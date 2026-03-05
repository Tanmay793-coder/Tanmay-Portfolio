import { reasonWithModel, retrieveContext } from './ai';

export async function categorizeEmail(message) {
  const category = /invoice|urgent|asap/i.test(message)
    ? 'Urgent'
    : /newsletter|update/i.test(message)
      ? 'Informational'
      : 'Spam';
  return category;
}

export async function draftReply({ message, personality }) {
  const context = await retrieveContext([message]);
  const response = await reasonWithModel({
    prompt: `Draft a reply using this tone: ${personality}`,
    context
  });
  return response.output;
}

export async function extractMeetingOutcomes(transcript) {
  const lines = transcript
    .split(/\n|\./)
    .map((line) => line.trim())
    .filter(Boolean);

  const actionItems = lines
    .filter((line) => /action|follow up|owner|todo|next step/i.test(line))
    .slice(0, 6);

  const decisions = lines.filter((line) => /decided|approved|agreed|selected|final/i.test(line)).slice(0, 6);

  const deadlines = lines
    .filter((line) => /by\s+\w+|deadline|due\s+\w+|\d{1,2}\/\d{1,2}|\d{4}-\d{2}-\d{2}/i.test(line))
    .slice(0, 6);

  const aiRefinement = await reasonWithModel({
    prompt:
      'Extract action items, key decisions, and deadlines from this transcript. Return concise bullet-ready phrasing.',
    context: [transcript]
  });

  return {
    actionItems: actionItems.length ? actionItems : ['No explicit action items detected.'],
    decisions: decisions.length ? decisions : ['No explicit decisions detected.'],
    deadlines: deadlines.length ? deadlines : ['No explicit deadlines detected.'],
    aiNote: aiRefinement.output
  };
}

export async function buildMeetingSummary(transcript) {
  const response = await reasonWithModel({
    prompt: 'Summarize meeting transcript with decisions and action items.',
    context: [transcript]
  });

  const outcomes = await extractMeetingOutcomes(transcript);
  return {
    summary: response.output,
    outcomes
  };
}

export function calibratePersonality({ currentTemperature, currentPrompt, ratings, feedback }) {
  const formality = Number(ratings.formality || 3);
  const friendliness = Number(ratings.friendliness || 3);
  const conciseness = Number(ratings.conciseness || 3);

  const avg = (formality + friendliness + conciseness) / 3;
  const temperatureShift = avg >= 4 ? 0.05 : avg <= 2 ? -0.05 : 0;
  const recommendedTemperature = Math.min(1, Math.max(0, Number(currentTemperature || 0.5) + temperatureShift));

  const additions = [];
  if (formality >= 4) additions.push('Use a formal and professional tone.');
  if (friendliness >= 4) additions.push('Maintain warm, collaborative language.');
  if (conciseness >= 4) additions.push('Keep responses brief and direct.');
  if (feedback) additions.push(`User feedback to incorporate: ${feedback}`);

  const recommendedSystemPrompt = `${currentPrompt || 'Mirror the user writing style.'} ${additions.join(' ')}`.trim();

  return {
    recommendedTemperature,
    recommendedSystemPrompt
  };
}
