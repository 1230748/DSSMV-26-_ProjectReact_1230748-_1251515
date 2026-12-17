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

module.exports = router;