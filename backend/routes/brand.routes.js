const express = require('express');
const router = express.Router();
const Brand = require('../models/Brand');
const Content = require('../models/Content');

router.post('/save-brand', async (req, res) => {
  try {
    const newBrand = new Brand(req.body);
    await newBrand.save();
    res.json(newBrand);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to save brand' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const brand = await Brand.findById(req.params.id);
    const content = await Content.find({ brandId: req.params.id });
    if (!brand) return res.status(404).json({ error: 'Not found' });
    res.json({ brand, content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Fetch failed' });
  }
});

module.exports = router;
