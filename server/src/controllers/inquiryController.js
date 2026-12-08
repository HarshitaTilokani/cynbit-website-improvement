const crypto = require('crypto');
const Inquiry = require('../models/Inquiry');
const { validateInquiry } = require('../utils/validate');
const { calculateEstimate } = require('../utils/estimate');

const newReference = () => 'CYN-' + crypto.randomBytes(3).toString('hex').toUpperCase();

// POST /api/inquiries
exports.createInquiry = async (req, res, next) => {
  try {
    const { data, errors, isValid } = validateInquiry(req.body);
    if (!isValid) {
      return res.status(400).json({ message: 'Please correct the highlighted fields.', errors });
    }
    const estimate = calculateEstimate(data);
    const inquiry = await Inquiry.create({ ...data, reference: newReference(), estimate });
    res.status(201).json({ reference: inquiry.reference, estimate: inquiry.estimate });
  } catch (err) {
    next(err);
  }
};

// POST /api/estimate  (no database; used for the live summary)
exports.previewEstimate = (req, res) => {
  const { service, features, timeline } = req.body || {};
  const estimate = calculateEstimate({
    service,
    features: Array.isArray(features) ? features : [],
    timeline,
  });
  if (!estimate) return res.status(400).json({ message: 'Unknown service.' });
  res.json(estimate);
};

// GET /api/inquiries  (admin key required)
exports.listInquiries = async (req, res, next) => {
  try {
    const items = await Inquiry.find().sort({ createdAt: -1 }).limit(50).lean();
    res.json({ count: items.length, items });
  } catch (err) {
    next(err);
  }
};
