import Choice from '../components/Choice.jsx';

export default function ScopeStep({ options, form, errors, onToggleFeature, onChange }) {
  const service = options.services.find((s) => s.id === form.service);

  return (
    <>
      <fieldset>
        <legend>What should it include?</legend>
        <p className="muted">Select everything that applies to {service.label.toLowerCase()}.</p>
        <div className="choice-grid">
          {service.features.map((f) => (
            <Choice
              key={f.id}
              type="checkbox"
              name="features"
              checked={form.features.includes(f.id)}
              onChange={() => onToggleFeature(f.id)}
              title={f.label}
            />
          ))}
        </div>
        {errors.features && <p className="error" role="alert">{errors.features}</p>}
      </fieldset>

      <fieldset>
        <legend>When do you need it?</legend>
        <div className="choice-row">
          {options.timelines.map((t) => (
            <Choice
              key={t.id}
              type="radio"
              name="timeline"
              checked={form.timeline === t.id}
              onChange={() => onChange({ timeline: t.id })}
              title={t.label}
            />
          ))}
        </div>
        {errors.timeline && <p className="error" role="alert">{errors.timeline}</p>}
      </fieldset>

      <fieldset>
        <legend>What is your budget range?</legend>
        <div className="choice-row">
          {options.budgets.map((b) => (
            <Choice
              key={b.id}
              type="radio"
              name="budget"
              checked={form.budget === b.id}
              onChange={() => onChange({ budget: b.id })}
              title={b.label}
            />
          ))}
        </div>
        {errors.budget && <p className="error" role="alert">{errors.budget}</p>}
      </fieldset>
    </>
  );
}
