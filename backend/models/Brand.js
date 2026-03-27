const mongoose = require('mongoose');

const BrandSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  audience: { type: String, required: true },
  tagline: { type: String },
  description: { type: String },
  colors: {
    primary: String,
    secondary: String,
    accent: String,
    background: String,
    text: String
  },
  fonts: {
    heading: String,
    body: String
  },
  score: {
    consistency: Number,
    clarity: Number,
    completeness: Number,
    total: Number,
    suggestions: [String]
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Brand', BrandSchema);
