const mongoose = require('mongoose');

const ContentSchema = new mongoose.Schema({
  brandId: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand', required: true },
  type: { type: String, enum: ['social', 'landing_page'], required: true },
  content: { type: mongoose.Schema.Types.Mixed }, // Arbitrary JSON content
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Content', ContentSchema);
