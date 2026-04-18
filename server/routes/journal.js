const router = require('express').Router();
const Journal = require('../models/Journal');

router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 3;
    const posts = await Journal.find().sort({ createdAt: -1 }).limit(limit);
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
