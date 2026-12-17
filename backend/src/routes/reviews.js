const router = require('express').Router();
const db = require('../db');


const SELECT = `SELECT r.id, r.user_id AS userId, r.game_id AS gameId, r.rating, r.description AS text, u.username
                FROM reviews r JOIN users u ON u.id = r.user_id`;

const validRating = (n) => Number.isInteger(n) && n >= 1 && n <= 5;

router.get('/', (req, res) => {
    const rows = db.prepare(`
        ${SELECT}
        WHERE r.user_id = ?
        ORDER BY r.id DESC
    `).all(req.userId);

    res.json(rows);
});

router.post('/', (req, res) => {
    const { gameId, rating, text } = req.body;
    if (!gameId || !validRating(rating)) return res.status(400).json({ error: 'Dados inválidos' });
    const r = db.prepare('INSERT INTO reviews (user_id, game_id, rating, description) VALUES (?, ?, ?, ?)')
        .run(req.userId, gameId, rating, text || '');
    res.status(201).json(db.prepare(`${SELECT} WHERE r.id = ?`).get(r.lastInsertRowid));
});


router.put('/:id', (req, res) => {
    const row = db.prepare('SELECT * FROM reviews WHERE id = ?').get(req.params.id);
    if (!row) return res.status(404).json({ error: 'Não existe' });
    if (row.user_id !== req.userId) return res.status(403).json({ error: 'Esta review não é tua' });
    if (!validRating(req.body.rating)) return res.status(400).json({ error: 'Dados inválidos' });

    db.prepare('UPDATE reviews SET rating = ?, description = ? WHERE id = ?')
        .run(req.body.rating, req.body.text || '', row.id);

    res.json(db.prepare(`${SELECT} WHERE r.id = ?`).get(row.id));
});

router.delete('/:id', (req, res) => {
    const result = db.prepare(`
        DELETE FROM reviews
        WHERE id = ? AND user_id = ?
    `).run(req.params.id, req.userId);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Review não encontrada' });
    }

    res.status(204).end();
});

module.exports = router;