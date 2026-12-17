const router = require('express').Router();
const db = require('../db');

router.get('/:id/reviews', (req, res) => {
    const rows = db.prepare(
        `SELECT r.id, r.user_id AS userId, r.game_id AS gameId, r.rating, r.description, u.username
     FROM reviews r JOIN users u ON u.id = r.user_id
     WHERE r.game_id = ? ORDER BY r.id DESC`
    ).all(req.params.id);

    res.json(rows);
});

module.exports = router;