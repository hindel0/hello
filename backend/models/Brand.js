const mongoose = require('mongoose');

const brandSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, unique: true },
  slug: { type: String, required: true, trim: true, unique: true, index: true },
  description: { type: String, default: '' },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null, index: true },
  subCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'SubCategory', default: null, index: true },
  logo: { type: String, default: '' },
  status: { type: Boolean, default: true, index: true },
}, { timestamps: true });

module.exports = mongoose.model('Brand', brandSchema);
