const mongoose = require('mongoose');

const promoBannerSchema = new mongoose.Schema({
  imageUrl: { type: String, required: true },
  link: { type: String, default: '' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('PromoBanner', promoBannerSchema);
