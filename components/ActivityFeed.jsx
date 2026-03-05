export function ActivityFeed({ activities }) {
  return (
    <section className="glass p-5">
      <h3 className="text-lg font-semibold text-indigo-300">Activity Feed</h3>
      <ul className="mt-4 space-y-3">
        {activities.map((item) => (
          <li key={item.id} className="rounded-xl border border-slate-700 bg-slate-900/70 p-3 text-sm">
            <p>{item.message}</p>
            <p className="mt-1 text-xs text-slate-400">{item.timestamp}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
