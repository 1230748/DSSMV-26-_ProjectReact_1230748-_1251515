const router = require('express').Router();
const db = require('../db');

const STATUSES = ['backlog', 'playing', 'completed','platinumed', 'dropped'];

const COLS = `
    id,
    game_id AS gameId,
    name,
    cover,
    status
`;


router.get('/', (req, res) => {
    const rows = db.prepare(`
        SELECT ${COLS}
        FROM backlog
        WHERE user_id = ?
        ORDER BY id DESC
    `).all(req.userId);

    res.json(rows);
});


router.post('/', (req, res) => {
    const { gameId, name, cover, status } = req.body;

    if (!Number.isInteger(Number(gameId)) || Number(gameId) <= 0 || !name) {
        return res.status(400).json({ error: 'Dados inválidos' });
    }

    if (status && !STATUSES.includes(status)) {
        return res.status(400).json({ error: 'Estado inválido' });
    }

    const result = db.prepare(`
        INSERT INTO backlog (user_id, game_id, name, cover, status)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT (user_id, game_id) DO NOTHING
    `).run(
        req.userId,
        Number(gameId),
        name,
        cover || null,
        status || 'backlog'
    );

    const item = db.prepare(`
        SELECT ${COLS}
        FROM backlog
        WHERE user_id = ? AND game_id = ?
    `).get(req.userId, Number(gameId));

    res.status(result.changes > 0 ? 201 : 200).json(item);
});


router.put('/:id', (req, res) => {
    const { status } = req.body;

    if (!STATUSES.includes(status)) {
        return res.status(400).json({ error: 'Estado inválido' });
    }

    const result = db.prepare(`
        UPDATE backlog
        SET status = ?
        WHERE id = ? AND user_id = ?
    `).run(status, req.params.id, req.userId);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Jogo não encontrado' });
    }

    const item = db.prepare(`
        SELECT ${COLS}
        FROM backlog
        WHERE id = ?
    `).get(req.params.id);

    res.json(item);
});


router.delete('/:id', (req, res) => {
    const result = db.prepare(`
        DELETE FROM backlog
        WHERE id = ? AND user_id = ?
    `).run(req.params.id, req.userId);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Jogo não encontrado' });
    }

    res.status(204).end();
});

module.exports = router;