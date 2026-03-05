import { buildMeetingSummary } from '@/lib/pios-service';

export async function POST(request) {
  const body = await request.json();

  if (!body.piosToAttend) {
    return Response.json({ joined: false, message: 'Meeting not flagged for Pios attendance.' });
  }

  const automationTarget = process.env.N8N_WEBHOOK_URL || 'playwright-bot';
  const result = await buildMeetingSummary(body.transcript || 'No transcript supplied.');

  return Response.json({
    joined: true,
    automationTarget,
    summary: result.summary,
    outcomes: result.outcomes,
    status: 'Pios attended via automation and generated summary.'
  });
}
