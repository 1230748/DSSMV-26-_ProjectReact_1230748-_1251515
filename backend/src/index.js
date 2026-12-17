const { requireAuth } = require('./auth.js');

require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/reviews', requireAuth, require('./routes/reviews'));
app.use('/api/games', requireAuth, require('./routes/games'));
app.use('/api/backlog', requireAuth, require('./routes/backlog'));

app.use('/api/auth', require('./routes/auth'));

app.listen(3000, '0.0.0.0', () => console.log('API em http://0.0.0.0:3000'));