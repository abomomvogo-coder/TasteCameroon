require('dotenv').config();
const express = require('express');
const cors = require('cors');
const recipesRouter = require('./routes/recipes');
const regionsRouter = require('./routes/regions');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'recipes-service' }));

app.use('/recipes', recipesRouter);
app.use('/regions', regionsRouter);

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`recipes-service listening on port ${PORT}`));
