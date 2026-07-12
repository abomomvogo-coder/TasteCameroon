require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRouter = require('./routes/auth');
const favoritesRouter = require('./routes/favorites');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'users-service' }));

app.use('/auth', authRouter);
app.use('/users', favoritesRouter);

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => console.log(`users-service listening on port ${PORT}`));
