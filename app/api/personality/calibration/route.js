import { supabase } from '@/lib/supabase';
import { calibratePersonality } from '@/lib/pios-service';

export async function POST(request) {
  const body = await request.json();

  const ratings = {
    formality: Number(body.formality),
    friendliness: Number(body.friendliness),
    conciseness: Number(body.conciseness)
  };

  const recommendation = calibratePersonality({
    currentTemperature: body.currentTemperature,
    currentPrompt: body.currentPrompt,
    ratings,
    feedback: body.feedback || ''
  });

  const calibrationPayload = {
    user_id: body.userId || null,
    formality: ratings.formality,
    friendliness: ratings.friendliness,
    conciseness: ratings.conciseness,
    feedback: body.feedback || null,
    recommended_temperature: recommendation.recommendedTemperature,
    recommended_system_prompt: recommendation.recommendedSystemPrompt
  };

  const { error: insertError } = await supabase.from('personality_calibrations').insert(calibrationPayload);
  if (insertError) {
    return Response.json({ ok: false, error: insertError.message }, { status: 500 });
  }

  if (body.profileId) {
    await supabase
      .from('personality_profiles')
      .update({
        temperature: recommendation.recommendedTemperature,
        system_prompt: recommendation.recommendedSystemPrompt
      })
      .eq('id', body.profileId);
  }

  return Response.json({
    ok: true,
    recommendation
  });
}
