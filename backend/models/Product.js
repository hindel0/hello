const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String },
}, { timestamps: true });


const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  ingredients: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  wholesalePrice: { type: Number, default: null, min: 0 },
  originalPrice: { type: Number, default: null },
  category: { type: String, default: '' },
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
  subCategories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'SubCategory' }],
  brand: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand', default: null },
  image: { type: String, default: '' },
  images: [{ type: String }],
  stock: { type: Number, default: 0, min: 0 },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  reviews: [reviewSchema],
  tags: [{ type: String }],
  isNew: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
}, { timestamps: true, suppressReservedKeysWarning: true });


// Auto-calculate rating (Mongoose 9.x async middleware)
productSchema.pre('save', async function () {
  if (this.reviews.length > 0) {
    this.rating = this.reviews.reduce((sum, r) => sum + r.rating, 0) / this.reviews.length;
    this.numReviews = this.reviews.length;
  }
});

module.exports = mongoose.model('Product', productSchema);
