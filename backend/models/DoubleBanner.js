const mongoose = require('mongoose');

const bannerSlideSchema = new mongoose.Schema({
  imageUrl: { type: String, required: true },
  link: { type: String, default: '' },
});

const doubleBannerSchema = new mongoose.Schema({
  leftBanners: [bannerSlideSchema],
  rightBanners: [bannerSlideSchema],
}, { timestamps: true });

module.exports = mongoose.model('DoubleBanner', doubleBannerSchema);
