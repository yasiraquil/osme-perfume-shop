const router = require('express').Router();
const Product = require('../models/Product');
const Review  = require('../models/Review');

// GET /api/products?family=&limit=
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.family) filter.family = req.query.family;
    const limit = parseInt(req.query.limit) || 0;
    const products = await Product.find(filter)
      .select('slug name family mood eyebrow shortDesc priceBySize sizes gallery rating reviewCount')
      .limit(limit)
      .sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:slug
router.get('/:slug', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:slug/related
router.get('/:slug/related', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).select('family');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    const related = await Product.find({ family: product.family, slug: { $ne: req.params.slug } })
      .select('slug name family mood eyebrow shortDesc priceBySize sizes gallery rating reviewCount')
      .limit(4)
      .sort({ rating: -1 });
    res.json(related);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:slug/reviews?page=&limit=
router.get('/:slug/reviews', async (req, res) => {
  try {
    const page  = parseInt(req.query.page)  || 1;
    const limit = parseInt(req.query.limit) || 3;
    const skip  = (page - 1) * limit;
    const reviews = await Review.find({ productSlug: req.params.slug, approved: true })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
    const total = await Review.countDocuments({ productSlug: req.params.slug, approved: true });
    res.json({ reviews, total, page, limit });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products/:slug/reviews
router.post('/:slug/reviews', async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const { rating, title, body, authorName, authorEmail, size } = req.body;
    if (!rating || !title || !body || !authorName || !authorEmail) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (body.length < 20) {
      return res.status(400).json({ message: 'Review body must be at least 20 characters' });
    }

    const review = await Review.create({
      productId:   product._id,
      productSlug: req.params.slug,
      rating, title, body, authorName, authorEmail, size,
      approved: false,
    });
    res.status(201).json({ message: 'Review submitted and pending approval', review });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
