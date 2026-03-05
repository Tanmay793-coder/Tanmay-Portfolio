import { categorizeEmail, draftReply } from '@/lib/pios-service';

export async function POST(request) {
  const body = await request.json();
  const category = await categorizeEmail(body.message);
  const draft = await draftReply({
    message: body.message,
    personality: body.personality || 'professional'
  });

  const autoSend = category === 'Informational' && body.acknowledgementMode;
  return Response.json({
    category,
    draft,
    autoSend,
    action: autoSend ? 'Acknowledgement email sent automatically.' : 'Awaiting human approval.'
  });
}
