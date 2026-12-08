const express = require('express');
const controller = require('../controllers/inquiryController');
const requireAdminKey = require('../middleware/requireAdminKey');

const router = express.Router();

router.post('/inquiries', controller.createInquiry);
router.get('/inquiries', requireAdminKey, controller.listInquiries);
router.post('/estimate', controller.previewEstimate);

module.exports = router;
