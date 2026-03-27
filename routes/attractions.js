const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all attractions
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM attractions');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET attraction by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM attractions WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Attraction not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST create new attraction
router.post('/', async (req, res) => {
  const { name, detail, coverimage, latitude, longitude, likes } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO attractions (name, detail, coverimage, latitude, longitude, likes) VALUES (?, ?, ?, ?, ?, ?)',
      [name, detail, coverimage, latitude, longitude, likes || 0]
    );
    const [newAttraction] = await pool.query('SELECT * FROM attractions WHERE id = ?', [result.insertId]);
    res.status(201).json(newAttraction[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PUT update attraction by ID
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, detail, coverimage, latitude, longitude, likes } = req.body;
  try {
    const [result] = await pool.query(
      `UPDATE attractions
       SET name=?, detail=?, coverimage=?, latitude=?, longitude=?, likes=?
       WHERE id=?`,
      [name, detail, coverimage, latitude, longitude, likes, id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Attraction not found' });
    const [updated] = await pool.query('SELECT * FROM attractions WHERE id = ?', [id]);
    res.json(updated[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE attraction by ID
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM attractions WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Attraction not found' });
    res.json({ message: 'Attraction deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;