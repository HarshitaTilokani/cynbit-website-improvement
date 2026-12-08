const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    reference: { type: String, required: true, unique: true },
    name: { type: String, required: true, maxlength: 80 },
    email: { type: String, required: true, maxlength: 254 },
    company: { type: String, maxlength: 100, default: '' },
    service: { type: String, required: true },
    features: { type: [String], default: [] },
    timeline: { type: String, required: true },
    budget: { type: String, required: true },
    description: { type: String, required: true, maxlength: 2000 },
    estimate: {
      minWeeks: Number,
      maxWeeks: Number,
      tier: String,
      timelineTight: Boolean,
    },
    status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Inquiry', inquirySchema);
