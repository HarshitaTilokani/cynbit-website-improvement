import { useEffect, useState } from 'react';
import { getOptions, previewEstimate, submitInquiry } from './api.js';
import { validateStep } from './validation.js';
import Stepper from './components/Stepper.jsx';
import Summary from './components/Summary.jsx';
import Success from './components/Success.jsx';
import ServiceStep from './steps/ServiceStep.jsx';
import ScopeStep from './steps/ScopeStep.jsx';
import ContactStep from './steps/ContactStep.jsx';

const STEPS = ['Service', 'Scope', 'Your details'];
const EMPTY_FORM = {
  service: '',
  features: [],
  timeline: '',
  budget: '',
  name: '',
  email: '',
  company: '',
  description: '',
};

export default function App() {
  const [options, setOptions] = useState(null);
  const [loadError, setLoadError] = useState('');
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [estimate, setEstimate] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);

  const loadOptions = () => {
    setLoadError('');
    getOptions().then(setOptions).catch((err) => setLoadError(err.message));
  };
  useEffect(loadOptions, []);

  // Ask the server for the estimate whenever the inputs that affect it change.
  useEffect(() => {
    if (!form.service) {
      setEstimate(null);
      return undefined;
    }
    let cancelled = false;
    previewEstimate({ service: form.service, features: form.features, timeline: form.timeline })
      .then((r) => !cancelled && setEstimate(r))
      .catch(() => !cancelled && setEstimate(null));
    return () => {
      cancelled = true;
    };
  }, [form.service, form.features, form.timeline]);

  const update = (patch) => {
    setForm((f) => ({ ...f, ...patch }));
    setErrors((e) => {
      const next = { ...e };
      Object.keys(patch).forEach((key) => delete next[key]);
      return next;
    });
  };

  // Changing the service clears the scope, because items belong to one service.
  const chooseService = (id) => {
    if (id !== form.service) update({ service: id, features: [] });
  };
  const toggleFeature = (id) =>
    update({
      features: form.features.includes(id) ? form.features.filter((f) => f !== id) : [...form.features, id],
    });

  const next = () => {
    const found = validateStep(step, form);
    if (Object.keys(found).length > 0) return setErrors(found);
    setStep(step + 1);
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = validateStep(2, form);
    if (Object.keys(found).length > 0) return setErrors(found);
    setSubmitting(true);
    setSubmitError('');
    try {
      setResult(await submitInquiry(form));
    } catch (err) {
      setSubmitError(err.message);
      if (Object.keys(err.fieldErrors || {}).length > 0) setErrors(err.fieldErrors);
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setStep(0);
    setResult(null);
    setSubmitError('');
  };

  let body;
  if (loadError) {
    body = (
      <div className="state">
        <p className="error" role="alert">{loadError}</p>
        <button type="button" className="secondary" onClick={loadOptions}>Try again</button>
      </div>
    );
  } else if (!options) {
    body = <p className="state muted" aria-busy="true">Loading the form…</p>;
  } else if (result) {
    body = <Success result={result} onReset={reset} />;
  } else {
    body = (
      <div className="layout">
        <form className="panel" onSubmit={submit} noValidate>
          <Stepper steps={STEPS} current={step} />
          {step === 0 && (
            <ServiceStep services={options.services} value={form.service} onChange={chooseService} error={errors.service} />
          )}
          {step === 1 && (
            <ScopeStep options={options} form={form} errors={errors} onToggleFeature={toggleFeature} onChange={update} />
          )}
          {step === 2 && <ContactStep form={form} errors={errors} onChange={update} />}

          {submitError && <p className="error banner" role="alert">{submitError}</p>}

          <div className="actions">
            {step > 0 && (
              <button type="button" className="secondary" onClick={() => setStep(step - 1)} disabled={submitting}>
                Back
              </button>
            )}
            {step < 2 ? (
              <button type="button" onClick={next}>Continue</button>
            ) : (
              <button type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send brief'}</button>
            )}
          </div>
        </form>
        <Summary options={options} form={form} estimate={estimate} />
      </div>
    );
  }

  return (
    <>
      <header className="site-header">
        <a href="https://www.cynbit.in" className="wordmark">Cynbit Technologies</a>
      </header>
      <main>
        <h1>Start your project</h1>
        <p className="lead">
          Answer a few questions and the team receives a structured brief instead of a blank message.
        </p>
        {body}
      </main>
    </>
  );
}
