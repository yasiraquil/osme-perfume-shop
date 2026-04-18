const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  slug:            { type: String, required: true, unique: true },
  name:            { type: String, required: true },
  family:          { type: String, required: true },
  mood:            { type: String, required: true },
  eyebrow:         { type: String },
  shortDesc:       { type: String },
  description:     { type: String },
  longDescription: { type: String },
  howToWear:       { type: String },
  ingredients:     [String],
  sustainability:  { type: String },
  shipping:        { type: String },
  priceBySize: {
    '10ml':  Number,
    '50ml':  Number,
    '100ml': Number,
  },
  sizes:     [String],
  gallery:   [String],
  composer:  { type: String },
  year:      { type: Number },
  notes: {
    top:   [String],
    heart: [String],
    base:  [String],
  },
  rating:      { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  createdAt:   { type: Date, default: Date.now },
});

module.exports = mongoose.model('Product', productSchema);
