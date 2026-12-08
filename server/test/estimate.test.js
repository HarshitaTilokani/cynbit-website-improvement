const test = require('node:test');
const assert = require('node:assert');
const { calculateEstimate } = require('../src/utils/estimate');

test('adds base weeks and selected feature weeks', () => {
  const r = calculateEstimate({ service: 'software', features: ['web-app', 'dashboard'], timeline: 'flexible' });
  assert.strictEqual(r.minWeeks, 3 + 3 + 2);
  assert.strictEqual(r.maxWeeks, 12);
  assert.strictEqual(r.tier, 'Medium');
  assert.strictEqual(r.timelineTight, false);
});

test('flags a timeline shorter than the minimum estimate', () => {
  const r = calculateEstimate({ service: 'software', features: ['web-app', 'mobile-app'], timeline: 'asap' });
  assert.strictEqual(r.timelineTight, true);
});

test('returns null for an unknown service', () => {
  assert.strictEqual(calculateEstimate({ service: 'nope', features: [] }), null);
});
