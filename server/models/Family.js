const mongoose = require('mongoose');

const familySchema = new mongoose.Schema({
  slug:     { type: String, required: true, unique: true },
  name:     { type: String, required: true },
  imageUrl: { type: String },
  order:    { type: Number, default: 0 },
});

module.exports = mongoose.model('Family', familySchema);
