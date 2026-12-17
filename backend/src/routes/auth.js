const router = require('express').Router();
const bcrypt = require('bcryptjs');
const db = require('../db');
const { sign, requireAuth } = require('../auth');


router.post('/register', (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) return res.status(400).json({ error: 'Campos em falta' });
    try {
        const hash = bcrypt.hashSync(password, 10);
        const r = db.prepare('INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)')
            .run(username, email, hash);
        const user = { id: Number(r.lastInsertRowid), username };
        res.status(201).json({ user, token: sign(user) });
    } catch (e) {
        res.status(409).json({ error: 'Utilizador ou email já existe' });
    }
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const row = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!row || !bcrypt.compareSync(password, row.password_hash)) {
        return res.status(401).json({ error: 'Credenciais inválidas' });
    }
    const user = { id: row.id, username: row.username };
    res.json({ user, token: sign(user) });
});


router.delete('/me', requireAuth, (req, res) => {

    const result = db.prepare(
        'DELETE FROM users WHERE id = ?'
    ).run(req.userId);


    if (result.changes === 0) {
        return res.status(404).json({ error: 'Utilizador não encontrado' });
    }

    res.status(204).end();
});


module.exports = router;