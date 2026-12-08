const { SERVICES, TIMELINES, BUDGETS } = require('../data/options');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const asText = (value) => (typeof value === 'string' ? value.trim() : '');

// Returns cleaned data plus a field -> message map of problems.
function validateInquiry(body = {}) {
  const data = {
    name: asText(body.name),
    email: asText(body.email).toLowerCase(),
    company: asText(body.company),
    service: asText(body.service),
    features: Array.isArray(body.features)
      ? [...new Set(body.features.filter((f) => typeof f === 'string'))]
      : [],
    timeline: asText(body.timeline),
    budget: asText(body.budget),
    description: asText(body.description),
  };

  const errors = {};

  if (data.name.length < 2 || data.name.length > 80) {
    errors.name = 'Enter your name (2 to 80 characters).';
  }
  if (!EMAIL_PATTERN.test(data.email) || data.email.length > 254) {
    errors.email = 'Enter a valid email address.';
  }
  if (data.company.length > 100) {
    errors.company = 'Company name must be 100 characters or fewer.';
  }

  const service = SERVICES.find((s) => s.id === data.service);
  if (!service) {
    errors.service = 'Choose one of the listed services.';
  } else if (
    data.features.length === 0 ||
    !data.features.every((id) => service.features.some((f) => f.id === id))
  ) {
    errors.features = 'Select at least one item from the chosen service.';
  }

  if (!TIMELINES.some((t) => t.id === data.timeline)) {
    errors.timeline = 'Choose a timeline.';
  }
  if (!BUDGETS.some((b) => b.id === data.budget)) {
    errors.budget = 'Choose a budget range.';
  }
  if (data.description.length < 20 || data.description.length > 2000) {
    errors.description = 'Describe the project in 20 to 2000 characters.';
  }

  return { data, errors, isValid: Object.keys(errors).length === 0 };
}

module.exports = { validateInquiry };
