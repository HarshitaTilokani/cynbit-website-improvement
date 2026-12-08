const { SERVICES, TIMELINES } = require('../data/options');

// Simple rule-based estimate: base weeks for the service + weeks per selected item.
// The upper bound adds 50% to allow for unknowns. It is a planning aid, not a quote.
function calculateEstimate({ service, features = [], timeline }) {
  const svc = SERVICES.find((s) => s.id === service);
  if (!svc) return null;

  const chosen = svc.features.filter((f) => features.includes(f.id));
  const minWeeks = svc.baseWeeks + chosen.reduce((sum, f) => sum + f.weeks, 0);
  const maxWeeks = Math.ceil(minWeeks * 1.5);
  const tier = minWeeks <= 4 ? 'Small' : minWeeks <= 10 ? 'Medium' : 'Large';

  const target = TIMELINES.find((t) => t.id === timeline);
  const timelineTight = Boolean(target && target.weeks && target.weeks < minWeeks);

  return { minWeeks, maxWeeks, tier, timelineTight };
}

module.exports = { calculateEstimate };
