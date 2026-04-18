const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema({
  slug:      { type: String, required: true, unique: true },
  title:     { type: String, required: true },
  eyebrow:   { type: String },
  readTime:  { type: String },
  imageUrl:  { type: String },
  excerpt:   { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Journal', journalSchema);
