require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { requireAuth } = require('./auth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/games', requireAuth, require('./routes/games'));
app.use('/api/reviews', requireAuth, require('./routes/reviews'));
app.use('/api/backlog', requireAuth, require('./routes/backlog'));
app.use('/api/suggest', requireAuth, require('./routes/suggest'));

module.exports = app;