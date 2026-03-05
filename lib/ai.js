export async function reasonWithModel({ prompt, context }) {
  const model = process.env.AI_MODEL || 'gpt-4o';
  return {
    model,
    output: `Pios response for: ${prompt}. Context refs: ${context.length}`
  };
}

export async function retrieveContext(emailEmbeddings) {
  return emailEmbeddings.slice(0, 5);
}
