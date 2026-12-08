export default function Summary({ options, form, estimate }) {
  const service = options.services.find((s) => s.id === form.service);
  const features = service ? service.features.filter((f) => form.features.includes(f.id)) : [];
  const timeline = options.timelines.find((t) => t.id === form.timeline);
  const budget = options.budgets.find((b) => b.id === form.budget);

  return (
    <aside className="summary" aria-label="Your brief so far">
      <h2>Your brief</h2>
      {!service ? (
        <p className="muted">Choose a service to start building your brief.</p>
      ) : (
        <dl>
          <dt>Service</dt>
          <dd>{service.label}</dd>
          {features.length > 0 && (
            <>
              <dt>Scope</dt>
              <dd>
                <ul>
                  {features.map((f) => (
                    <li key={f.id}>{f.label}</li>
                  ))}
                </ul>
              </dd>
            </>
          )}
          {timeline && (
            <>
              <dt>Timeline</dt>
              <dd>{timeline.label}</dd>
            </>
          )}
          {budget && (
            <>
              <dt>Budget</dt>
              <dd>{budget.label}</dd>
            </>
          )}
        </dl>
      )}

      {estimate && form.features.length > 0 && (
        <div className="estimate">
          <p className="estimate-figure">
            {estimate.minWeeks} to {estimate.maxWeeks} weeks
          </p>
          <p className="muted">
            {estimate.tier} project. Based on the items selected; the final plan is agreed with the team.
          </p>
          {estimate.timelineTight && (
            <p className="notice">
              Your target timeline is shorter than this range. The team may suggest delivering in phases.
            </p>
          )}
        </div>
      )}
    </aside>
  );
}
