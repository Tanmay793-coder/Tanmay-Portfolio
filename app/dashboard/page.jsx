import { ActivityFeed } from '@/components/ActivityFeed';
import { DashboardCards } from '@/components/DashboardCards';
import { MeetingOutcomes } from '@/components/MeetingOutcomes';
import { Sidebar } from '@/components/Sidebar';
import { extractMeetingOutcomes } from '@/lib/pios-service';

const activities = [
  { id: 1, message: 'Pios is summarizing the 10 AM Marketing Sync.', timestamp: 'Live now' },
  { id: 2, message: 'Pios auto-acknowledged a low-risk vendor email.', timestamp: '2 min ago' },
  { id: 3, message: 'Pios drafted an urgent client response for approval.', timestamp: '6 min ago' }
];

const sampleTranscript = `
Marketing sync started at 10:00. We decided to launch the beta landing page this Friday.
Action item: Aisha will finalize the hero copy by Thursday 5 PM.
Action item: Tanmay will approve campaign budget by 2026-03-10.
We agreed to pause paid ads in Region B until CAC normalizes.
Deadline: analytics team to submit funnel breakdown by 03/12.
`;

export default async function DashboardPage() {
  const outcomes = await extractMeetingOutcomes(sampleTranscript);

  return (
    <main className="mx-auto grid min-h-screen max-w-7xl gap-4 p-4 lg:grid-cols-[260px_1fr]">
      <Sidebar />
      <div className="space-y-4">
        <section className="glass p-6">
          <h1 className="text-2xl font-bold text-indigo-300">Pios Command Center</h1>
          <p className="mt-2 text-slate-300">
            Production dashboard for digital twin automation across emails, calendars, and meeting workflows.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-200">
            <span className="rounded-full border border-indigo-400/40 px-3 py-1">OAuth2 Scopes Enabled</span>
            <span className="rounded-full border border-indigo-400/40 px-3 py-1">Human-in-the-loop: ON</span>
            <span className="rounded-full border border-indigo-400/40 px-3 py-1">RAG Context: Supabase Vector</span>
          </div>
        </section>

        <DashboardCards />
        <MeetingOutcomes outcomes={outcomes} />
        <ActivityFeed activities={activities} />
      </div>
    </main>
  );
}
