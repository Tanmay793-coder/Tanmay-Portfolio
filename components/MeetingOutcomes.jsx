export function MeetingOutcomes({ outcomes }) {
  return (
    <section className="glass p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-indigo-300">Meeting Outcomes</h3>
        <span className="rounded-full border border-indigo-400/40 px-3 py-1 text-xs text-slate-200">
          AI Extracted
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
          <h4 className="text-sm font-semibold text-indigo-200">Action Items</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {outcomes.actionItems.map((item, idx) => (
              <li key={`a-${idx}`}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
          <h4 className="text-sm font-semibold text-indigo-200">Key Decisions</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {outcomes.decisions.map((item, idx) => (
              <li key={`d-${idx}`}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="rounded-xl border border-slate-700 bg-slate-900/70 p-3">
          <h4 className="text-sm font-semibold text-indigo-200">Deadlines</h4>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
            {outcomes.deadlines.map((item, idx) => (
              <li key={`l-${idx}`}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
