import { PersonalityCalibration } from '@/components/PersonalityCalibration';
import { Sidebar } from '@/components/Sidebar';

export default function PersonalityPage() {
  return (
    <main className="mx-auto grid min-h-screen max-w-7xl gap-4 p-4 lg:grid-cols-[260px_1fr]">
      <Sidebar />
      <div className="space-y-4">
        <section className="glass p-6">
          <h1 className="text-2xl font-bold text-indigo-300">Personality Engine</h1>
          <p className="mt-2 text-slate-300">
            Upload writing samples so Pios can tune system prompt, temperature and response style.
          </p>

          <form className="mt-5 space-y-4" action="/api/personality" method="post">
            <label className="block text-sm text-slate-200">
              Writing Sample
              <textarea
                name="sample"
                rows={6}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 p-3"
                placeholder="Paste an email or note written in your personal style"
                required
              />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block text-sm text-slate-200">
                Temperature
                <input
                  name="temperature"
                  type="number"
                  min="0"
                  max="1"
                  step="0.1"
                  defaultValue="0.5"
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 p-3"
                />
              </label>
              <label className="block text-sm text-slate-200">
                Human-in-the-loop for sensitive actions
                <select
                  name="hitl"
                  defaultValue="true"
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 p-3"
                >
                  <option value="true">Enabled</option>
                  <option value="false">Disabled</option>
                </select>
              </label>
            </div>

            <button className="rounded-xl bg-indigo-500 px-4 py-2 font-semibold text-white hover:bg-indigo-400">
              Save Personality Vector
            </button>
          </form>
        </section>

        <PersonalityCalibration />
      </div>
    </main>
  );
}
