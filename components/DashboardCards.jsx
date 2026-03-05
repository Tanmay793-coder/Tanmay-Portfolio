export function DashboardCards() {
  const cards = [
    {
      title: 'Email Proxy',
      detail: 'Categorizes incoming mail, drafts in your voice, and auto-acknowledges low-risk threads.'
    },
    {
      title: 'Meeting Proxy',
      detail: 'Attends meetings marked “Pios to Attend”, records transcript, and sends summary.'
    },
    {
      title: 'Security & HITL',
      detail: 'AES-256 encrypted tokens and human-in-the-loop controls for sensitive actions.'
    }
  ];

  return (
    <section className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <article key={card.title} className="glass p-4">
          <h3 className="font-semibold text-indigo-300">{card.title}</h3>
          <p className="mt-2 text-sm text-slate-300">{card.detail}</p>
        </article>
      ))}
    </section>
  );
}
