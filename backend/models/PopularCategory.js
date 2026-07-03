const mongoose = require('mongoose');

const popularCategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  to: { type: String, required: true },
  image: { type: String, required: true },
  imageAlt: { type: String, default: '' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('PopularCategory', popularCategorySchema);
