const router = require('express').Router();
const db = require('../db');
const { askLLM } = require('../llm');
const { igdb } = require('../igdb');

const MOODS = ['relaxado', 'energético', 'curioso', 'com pouco tempo'];

const genreCache = new Map();   // gameId → lista de géneros

async function getGenres(ids) {
    const missing = ids.filter((id) => !genreCache.has(id));

    if (missing.length > 0) {
        const games = await igdb(
            'games',
            `fields genres.name; where id = (${missing.join(',')}); limit ${missing.length};`
        );
        for (const id of missing) genreCache.set(id, []);
        for (const g of games) genreCache.set(g.id, (g.genres || []).map((x) => x.name));
    }

    return Object.fromEntries(ids.map((id) => [id, genreCache.get(id) || []]));
}

// códigos de tempo do Open-Meteo (WMO)
function describeWeather(code) {
    if (code === 0) return 'céu limpo';
    if (code <= 3) return 'nublado';
    if (code === 45 || code === 48) return 'nevoeiro';
    if (code >= 51 && code <= 67) return 'chuva';
    if (code >= 71 && code <= 77) return 'neve';
    if (code >= 80 && code <= 82) return 'aguaceiros';
    if (code >= 95) return 'trovoada';
    return 'tempo variável';
}

async function getWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}`
        + '&current=temperature_2m,weather_code';
    const r = await fetch(url, { signal: AbortSignal.timeout(3000) });
    if (!r.ok) throw new Error(`Open-Meteo ${r.status}`);
    const j = await r.json();
    return {
        temperature: j.current.temperature_2m,
        description: describeWeather(j.current.weather_code)
    };
}

function buildPrompt({ mood, weather, candidates, history, genres }) {
    const hora = new Date().getHours();
    const tempo = weather ? `${weather.description}, ${weather.temperature}°C` : 'desconhecido';
    const g = (id) => (genres[id] && genres[id].length ? ` [${genres[id].join(', ')}]` : '');

    const lista = candidates
        .map((c) => `- id ${c.gameId}: ${c.name} (${c.status})${g(c.gameId)}`).join('\n');
    const passado = history.length
        ? history.map((h) => `- ${h.name} (${h.status})${g(h.gameId)}`).join('\n')
        : '- (nenhum)';

    return `Escolhe UM jogo do backlog de um utilizador para ele jogar agora.
Tempo: ${tempo}. Hora: ${hora}h. Humor: ${mood}.

Backlog (escolhe só daqui):
${lista}

Jogos que terminou ou abandonou recentemente:
${passado}

Se fizer sentido, prefere géneros parecidos com os dos jogos que terminou e evita os dos que abandonou.

Responde APENAS com um objeto JSON, sem mais texto:
{"gameId": <id do backlog>, "reason": "<uma frase curta em português>"}`;
}

function extractJson(text) {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start === -1 || end === -1) throw new Error('Resposta sem JSON');
    return text.slice(start, end + 1);
}

router.post('/', async (req, res) => {
    const { mood, lat, lon } = req.body;

    const coordsOk = typeof lat === 'number' && typeof lon === 'number'
        && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
    if (!MOODS.includes(mood) || !coordsOk) {
        return res.status(400).json({ error: 'Dados inválidos' });
    }

    const candidates = db.prepare(`
        SELECT game_id AS gameId, name, cover, status
        FROM backlog
        WHERE user_id = ? AND status IN ('backlog', 'playing')
    `).all(req.userId);

    if (candidates.length === 0) {
        return res.status(404).json({ error: 'O teu backlog está vazio' });
    }

    const history = db.prepare(`
        SELECT game_id AS gameId, name, status FROM backlog
        WHERE user_id = ? AND status IN ('completed', 'platinumed', 'dropped')
        ORDER BY id DESC LIMIT 5
    `).all(req.userId);

    const ids = [...new Set([...candidates, ...history].map((j) => j.gameId))];

    // o tempo e os géneros são extras: se falharem, a sugestão sai na mesma
    const [weather, genres] = await Promise.all([
        getWeather(lat, lon).catch((e) => { console.error('Open-Meteo:', e); return null; }),
        getGenres(ids).catch((e) => { console.error('Géneros:', e); return {}; })
    ]);

    let game = null;
    let reason = '';

    try {
        const answer = await askLLM(buildPrompt({ mood, weather, candidates, history, genres }));
        const parsed = JSON.parse(extractJson(answer));
        game = candidates.find((c) => c.gameId === Number(parsed.gameId)) || null;
        if (typeof parsed.reason === 'string') reason = parsed.reason.trim().slice(0, 200);
    } catch (e) {
        console.error('LLM:', e);
    }

    // o LLM falhou, inventou um jogo ou não deu razão: sorteio
    if (!game || !reason) {
        game = candidates[Math.floor(Math.random() * candidates.length)];
        reason = 'Escolhi ao acaso um jogo do teu backlog.';
    }

    res.json({ game, reason, weather });
});

module.exports = router;