const mongoose = require('mongoose');

const b2bRequestSchema = new mongoose.Schema({
  nomParapharmacie: { type: String, required: true, trim: true },
  ice: { type: String, required: true, trim: true },
  ville: { type: String, required: true, trim: true },
  telephone: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  password: { type: String },
  status: { type: String, enum: ['en_attente', 'approuve', 'refuse'], default: 'en_attente', index: true },
}, { timestamps: true });

module.exports = mongoose.model('B2BRequest', b2bRequestSchema);
