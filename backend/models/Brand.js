const mongoose = require('mongoose');

const brandSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, unique: true },
  slug: { type: String, required: true, trim: true, unique: true, index: true },
  logo: { type: String, default: '' },
  status: { type: Boolean, default: true, index: true },
}, { timestamps: true });

module.exports = mongoose.model('Brand', brandSchema);
