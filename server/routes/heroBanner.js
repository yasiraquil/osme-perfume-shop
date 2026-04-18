const router = require('express').Router();
const HeroBanner = require('../models/HeroBanner');

router.get('/', async (req, res) => {
  try {
    const banner = await HeroBanner.findOne({ active: true });
    if (!banner) return res.status(404).json({ message: 'No active banner' });
    res.json(banner);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
