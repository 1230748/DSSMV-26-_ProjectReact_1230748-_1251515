const router = require('express').Router();
const db = require('../db');

const MOODS = ['relaxado', 'energético', 'curioso', 'com pouco tempo'];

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
    const r = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw new Error(`Open-Meteo ${r.status}`);
    const j = await r.json();
    return {
        temperature: j.current.temperature_2m,
        description: describeWeather(j.current.weather_code)
    };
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


    let weather = null;
    try {
        weather = await getWeather(lat, lon);
    } catch (e) {
        console.error(e);
    }

    const game = candidates[Math.floor(Math.random() * candidates.length)];

    res.json({
        game,
        reason: 'Escolhi ao acaso um jogo do teu backlog.',
        weather
    });
});

module.exports = router;