const router = require('express').Router();
const Family = require('../models/Family');

router.get('/', async (req, res) => {
  try {
    const families = await Family.find().sort({ order: 1 });
    res.json(families);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
