const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  productId:   { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  productSlug: { type: String, required: true },
  rating:      { type: Number, required: true, min: 1, max: 5 },
  title:       { type: String, required: true },
  body:        { type: String, required: true },
  authorName:  { type: String, required: true },
  authorEmail: { type: String, required: true },
  size:        { type: String },
  verified:    { type: Boolean, default: false },
  approved:    { type: Boolean, default: false },
  createdAt:   { type: Date, default: Date.now },
});

module.exports = mongoose.model('Review', reviewSchema);
