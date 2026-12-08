function Field({ id, label, optional, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {optional && <span className="muted">(optional)</span>}
      </label>
      {children}
      {error && <p className="error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}

export default function ContactStep({ form, errors, onChange }) {
  const bind = (key) => ({
    id: key,
    value: form[key],
    onChange: (e) => onChange({ [key]: e.target.value }),
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
  });

  return (
    <fieldset>
      <legend>Tell us about the project</legend>
      <Field id="description" label="What are you trying to achieve?" error={errors.description}>
        <textarea rows="5" maxLength={2000} {...bind('description')} />
        <p className="muted counter">{form.description.trim().length} / 2000</p>
      </Field>
      <div className="field-row">
        <Field id="name" label="Full name" error={errors.name}>
          <input type="text" autoComplete="name" {...bind('name')} />
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          <input type="email" autoComplete="email" {...bind('email')} />
        </Field>
      </div>
      <Field id="company" label="Company" optional error={errors.company}>
        <input type="text" autoComplete="organization" {...bind('company')} />
      </Field>
    </fieldset>
  );
}
