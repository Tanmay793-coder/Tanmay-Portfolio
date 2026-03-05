import { supabase } from '@/lib/supabase';

export async function POST(request) {
  const formData = await request.formData();
  const sample = formData.get('sample');
  const temperature = Number(formData.get('temperature'));
  const hitl = formData.get('hitl') === 'true';

  const payload = {
    sample,
    temperature,
    hitl,
    system_prompt: `Mirror user tone from provided writing sample. Respect HITL=${hitl}.`
  };

  const { error } = await supabase.from('personality_profiles').insert(payload);
  if (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }

  return Response.json({ ok: true, message: 'Personality profile saved.' });
}
