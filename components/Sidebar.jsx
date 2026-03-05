import Link from 'next/link';

const links = [
  { href: '/dashboard', label: 'Command Center' },
  { href: '/personality', label: 'Personality Engine' }
];

export function Sidebar() {
  return (
    <aside className="glass h-fit p-4 lg:sticky lg:top-4">
      <h2 className="text-lg font-semibold text-indigo-300">Pios</h2>
      <p className="mt-1 text-sm text-slate-300">Digital Twin AI</p>
      <nav className="mt-4 space-y-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block rounded-lg border border-slate-700 px-3 py-2 text-sm hover:border-indigo-400 hover:text-indigo-300"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
