const mongoose = require('mongoose');

const heroBannerSchema = new mongoose.Schema({
  active:   { type: Boolean, default: true },
  eyebrow:  { type: String },
  title:    { type: String, required: true },
  body:     { type: String },
  imageUrl: { type: String },
  primaryCta: {
    label: String,
    href:  String,
  },
  secondaryCta: {
    label: String,
    href:  String,
  },
});

module.exports = mongoose.model('HeroBanner', heroBannerSchema);
