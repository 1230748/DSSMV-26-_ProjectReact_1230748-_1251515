const router = require('express').Router();
const db = require('../db');


const SELECT = `SELECT r.id, r.user_id AS userId, r.game_id AS gameId, r.rating, r.description, u.username
                FROM reviews r JOIN users u ON u.id = r.user_id`;

const validRating = (n) => Number.isInteger(n) && n >= 1 && n <= 5;


router.post('/', (req, res) => {
    const { gameId, rating, description } = req.body;
    if (!gameId || !validRating(rating)) return res.status(400).json({ error: 'Dados inválidos' });
    const r = db.prepare('INSERT INTO reviews (user_id, game_id, rating, description) VALUES (?, ?, ?, ?)')
        .run(req.userId, gameId, rating, description || '');
    res.status(201).json(db.prepare(`${SELECT} WHERE r.id = ?`).get(r.lastInsertRowid));
});


router.put('/:id', (req, res) => {
    const row = db.prepare('SELECT * FROM reviews WHERE id = ?').get(req.params.id);
    if (!row) return res.status(404).json({ error: 'Não existe' });
    if (row.user_id !== req.userId) return res.status(403).json({ error: 'Esta review não é tua' });
    if (!validRating(req.body.rating)) return res.status(400).json({ error: 'Dados inválidos' });

    db.prepare('UPDATE reviews SET rating = ?, description = ? WHERE id = ?')
        .run(req.body.rating, req.body.description || '', row.id);

    res.json(db.prepare(`${SELECT} WHERE r.id = ?`).get(row.id));
});

module.exports = router;