export default function Success({ result, onReset }) {
  const { reference, estimate } = result;
  return (
    <section className="success" aria-live="polite">
      <h2>Your brief has been saved</h2>
      <p>
        Reference <strong className="reference">{reference}</strong>. Quote this ID when you contact the
        team about this request.
      </p>
      <p className="muted">
        Indicative effort: {estimate.minWeeks} to {estimate.maxWeeks} weeks ({estimate.tier.toLowerCase()} project).
      </p>
      <div className="actions">
        <button type="button" className="secondary" onClick={onReset}>Start another brief</button>
        <a className="link" href="https://www.cynbit.in">Back to cynbit.in</a>
      </div>
    </section>
  );
}
