const express = require('express');
const pool = require('../db');
const requireAuth = require('../middleware/auth');
const router = express.Router();

router.get('/:userId/favorites', requireAuth, async (req, res) => {
  try {
    if (parseInt(req.params.userId) !== req.user.userId) return res.status(403).json({ error: 'Forbidden' });
    const result = await pool.query('SELECT recipe_id FROM favorites WHERE user_id = $1', [req.params.userId]);
    res.json(result.rows.map(r => r.recipe_id));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

router.post('/:userId/favorites', requireAuth, async (req, res) => {
  try {
    if (parseInt(req.params.userId) !== req.user.userId) return res.status(403).json({ error: 'Forbidden' });
    const { recipe_id } = req.body;
    await pool.query(
      'INSERT INTO favorites (user_id, recipe_id) VALUES ($1,$2) ON CONFLICT DO NOTHING',
      [req.params.userId, recipe_id]
    );
    res.status(201).json({ message: 'Added to favorites' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add favorite' });
  }
});

router.delete('/:userId/favorites/:recipeId', requireAuth, async (req, res) => {
  try {
    if (parseInt(req.params.userId) !== req.user.userId) return res.status(403).json({ error: 'Forbidden' });
    await pool.query('DELETE FROM favorites WHERE user_id = $1 AND recipe_id = $2', [req.params.userId, req.params.recipeId]);
    res.json({ message: 'Removed from favorites' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
});

module.exports = router;
