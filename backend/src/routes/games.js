const router = require('express').Router();
const db = require('../db');
const { igdb, cover } = require('../igdb');


router.get('/search', async (req, res) => {
    const q = String(req.query.q || '').replaceAll('"', '').trim();

    if (q.length < 2) {
        return res.json([]);
    }

    try {
        const games = await igdb(
            'games',
            `search "${q}"; fields name,cover.image_id; limit 20;`
        );

        res.json(
            games.map((g) => ({
                id: g.id,
                name: g.name,
                cover: cover(g.cover)
            }))
        );

    } catch (e) {
        console.error(e);
        res.status(502).json({ error: 'Erro ao contactar o IGDB' });
    }
});


router.get('/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'id inválido' });
    }

    try {
        const games = await igdb(
            'games',
            `fields name,summary,genres.name,cover.image_id; where id = ${id};`
        );

        const g = games[0];

        if (!g) {
            return res.status(404).json({ error: 'Jogo não encontrado' });
        }

        res.json({
            id: g.id,
            name: g.name,
            summary: g.summary,
            genres: (g.genres || []).map((x) => x.name),
            cover: cover(g.cover)
        });

    } catch (e) {
        console.error(e);
        res.status(502).json({ error: 'Erro ao contactar o IGDB' });
    }
});


router.get('/:id/reviews', (req, res) => {
    const rows = db.prepare(`
        SELECT r.id,
               r.user_id AS userId,
               r.game_id AS gameId,
               r.rating,
               r.description AS text,
               u.username
        FROM reviews r
        JOIN users u ON u.id = r.user_id
        WHERE r.game_id = ?
        ORDER BY r.id DESC
    `).all(req.params.id);

    res.json(rows);
});

module.exports = router;