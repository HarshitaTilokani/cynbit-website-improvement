import Choice from '../components/Choice.jsx';

export default function ServiceStep({ services, value, onChange, error }) {
  return (
    <fieldset>
      <legend>What do you need help with?</legend>
      <p className="muted">Pick the closest match. You can add detail in the last step.</p>
      <div className="choice-grid">
        {services.map((s) => (
          <Choice
            key={s.id}
            type="radio"
            name="service"
            checked={value === s.id}
            onChange={() => onChange(s.id)}
            title={s.label}
            description={s.description}
          />
        ))}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </fieldset>
  );
}
