const test = require('node:test');
const assert = require('node:assert');
const { validateInquiry } = require('../src/utils/validate');

const valid = {
  name: 'Asha Verma',
  email: 'Asha@Example.com ',
  company: '',
  service: 'software',
  features: ['web-app', 'dashboard'],
  timeline: '1-2-months',
  budget: '1l-5l',
  description: 'We need an internal dashboard for tracking field visits.',
};

test('accepts a complete valid inquiry and normalises the email', () => {
  const { isValid, data } = validateInquiry(valid);
  assert.strictEqual(isValid, true);
  assert.strictEqual(data.email, 'asha@example.com');
});

test('rejects empty body with an error per required field', () => {
  const { isValid, errors } = validateInquiry({});
  assert.strictEqual(isValid, false);
  for (const key of ['name', 'email', 'service', 'timeline', 'budget', 'description']) {
    assert.ok(errors[key], `expected error for ${key}`);
  }
});

test('rejects a bad email', () => {
  assert.ok(validateInquiry({ ...valid, email: 'not-an-email' }).errors.email);
});

test('rejects a feature that belongs to a different service', () => {
  assert.ok(validateInquiry({ ...valid, features: ['voice-agent'] }).errors.features);
});

test('rejects a too-short description', () => {
  assert.ok(validateInquiry({ ...valid, description: 'too short' }).errors.description);
});

test('ignores non-string values instead of crashing', () => {
  const { isValid } = validateInquiry({ ...valid, name: { $ne: '' }, features: [1, 2] });
  assert.strictEqual(isValid, false);
});
