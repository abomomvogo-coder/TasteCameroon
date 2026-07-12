const express = require('express');
const pool = require('../db');
const router = express.Router();

// GET /recipes - list all, optional ?category= filter
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = `SELECT r.*, g.name AS region_name FROM recipes r
                 JOIN regions g ON r.region_id = g.id WHERE 1=1`;
    const params = [];
    if (category) {
      params.push(category);
      query += ` AND r.category = $${params.length}`;
    }
    if (search) {
      params.push(`%${search.toLowerCase()}%`);
      query += ` AND (LOWER(r.name) LIKE $${params.length} OR EXISTS (
        SELECT 1 FROM unnest(r.ingredients) i WHERE LOWER(i) LIKE $${params.length}))`;
    }
    query += ' ORDER BY r.name';
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch recipes' });
  }
});

// GET /recipes/:id
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT r.*, g.name AS region_name FROM recipes r
       JOIN regions g ON r.region_id = g.id WHERE r.id = $1`,
      [req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Recipe not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch recipe' });
  }
});

// GET /recipes/region/:regionName
router.get('/region/:regionName', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT r.*, g.name AS region_name FROM recipes r
       JOIN regions g ON r.region_id = g.id WHERE LOWER(g.name) = LOWER($1)`,
      [req.params.regionName]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch recipes for region' });
  }
});

// POST /recipes - create new recipe
router.post('/', async (req, res) => {
  try {
    const { name, region_id, ingredients, preparation, cook_time_minutes, category, image_url, cultural_note } = req.body;
    if (!name || !region_id || !ingredients || !preparation) {
      return res.status(400).json({ error: 'name, region_id, ingredients, preparation are required' });
    }
    const result = await pool.query(
      `INSERT INTO recipes (name, region_id, ingredients, preparation, cook_time_minutes, category, image_url, cultural_note)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [name, region_id, ingredients, preparation, cook_time_minutes, category, image_url, cultural_note]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create recipe' });
  }
});

module.exports = router;
