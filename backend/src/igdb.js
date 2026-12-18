let cache = { token: null, exp: 0 };

async function getToken() {
    if (cache.token && Date.now() < cache.exp) {
        return cache.token;
    }

    const url = `https://id.twitch.tv/oauth2/token?client_id=${process.env.TWITCH_CLIENT_ID}`
        + `&client_secret=${process.env.TWITCH_CLIENT_SECRET}&grant_type=client_credentials`;

    const r = await fetch(url, { method: 'POST' });
    const j = await r.json();

    if (!r.ok || !j.access_token) {
        throw new Error('Erro ao obter token da Twitch');
    }

    cache = {
        token: j.access_token,
        exp: Date.now() + (j.expires_in - 60) * 1000
    };

    return cache.token;
}

async function igdb(endpoint, body) {
    const r = await fetch(`https://api.igdb.com/v4/${endpoint}`, {
        method: 'POST',
        headers: {
            'Client-ID': process.env.TWITCH_CLIENT_ID,
            Authorization: `Bearer ${await getToken()}`,
            'Content-Type': 'text/plain'
        },
        body
    });

    if (!r.ok) {
        throw new Error(`IGDB ${r.status}`);
    }

    return r.json();
}

const cover = (c) => (
    c && c.image_id
        ? `https://images.igdb.com/igdb/image/upload/t_cover_big/${c.image_id}.jpg`
        : null
);

const screenshot = (s) => (
    s && s.image_id
        ? `https://images.igdb.com/igdb/image/upload/t_screenshot_big/${s.image_id}.jpg`
        : null
);

module.exports = { igdb, cover, screenshot };