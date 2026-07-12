const express = require('express');
const pool = require('../db');
const router = express.Router();

// GET /regions
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM regions ORDER BY name');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch regions' });
  }
});

// GET /regions/:name
router.get('/:name', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM regions WHERE LOWER(name) = LOWER($1)', [req.params.name]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Region not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch region' });
  }
});

module.exports = router;
