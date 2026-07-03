const mongoose = require('mongoose');

const storeSettingsSchema = new mongoose.Schema({
  name: { type: String, required: true, default: 'GoldPara', trim: true },
  email: { type: String, required: true, default: 'contact@goldpharma.ma', lowercase: true, trim: true },
  freeShippingFrom: { type: Number, default: 200 },
  phone: { type: String, default: '', trim: true },
  address: { type: String, default: '', trim: true },
  healthMinistryCert: { type: String, default: '', trim: true },
}, { timestamps: true });

module.exports = mongoose.model('StoreSettings', storeSettingsSchema);
