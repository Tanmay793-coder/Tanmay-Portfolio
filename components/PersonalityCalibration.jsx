'use client';

import { useState } from 'react';

const defaultState = {
  formality: 3,
  friendliness: 3,
  conciseness: 3,
  feedback: ''
};

export function PersonalityCalibration() {
  const [form, setForm] = useState(defaultState);
  const [status, setStatus] = useState('');

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus('Calibrating...');

    const response = await fetch('/api/personality/calibration', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        currentTemperature: 0.5,
        currentPrompt: 'Mirror the user writing style with balanced clarity.',
        userId: 'demo-user',
        profileId: null
      })
    });

    const data = await response.json();
    if (!response.ok) {
      setStatus(`Calibration failed: ${data.error || 'Unknown error'}`);
      return;
    }

    setStatus(
      `Updated recommendation → Temp: ${data.recommendation.recommendedTemperature.toFixed(2)} | Prompt tuned.`
    );
  };

  return (
    <section className="glass p-6">
      <h2 className="text-xl font-semibold text-indigo-300">Personality Calibration</h2>
      <p className="mt-2 text-sm text-slate-300">
        Rate draft quality (1-5) and share quick feedback so Pios can tune temperature and system prompt.
      </p>

      <form className="mt-4 space-y-4" onSubmit={onSubmit}>
        <div className="grid gap-4 md:grid-cols-3">
          <label className="text-sm text-slate-200">
            Formality (1-5)
            <input
              type="number"
              min="1"
              max="5"
              name="formality"
              value={form.formality}
              onChange={onChange}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 p-3"
            />
          </label>
          <label className="text-sm text-slate-200">
            Friendliness (1-5)
            <input
              type="number"
              min="1"
              max="5"
              name="friendliness"
              value={form.friendliness}
              onChange={onChange}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 p-3"
            />
          </label>
          <label className="text-sm text-slate-200">
            Conciseness (1-5)
            <input
              type="number"
              min="1"
              max="5"
              name="conciseness"
              value={form.conciseness}
              onChange={onChange}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 p-3"
            />
          </label>
        </div>

        <label className="block text-sm text-slate-200">
          Short Feedback
          <textarea
            name="feedback"
            rows={3}
            value={form.feedback}
            onChange={onChange}
            className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900/80 p-3"
            placeholder="Example: make introductions warmer but keep paragraphs shorter"
          />
        </label>

        <button className="rounded-xl bg-indigo-500 px-4 py-2 font-semibold text-white hover:bg-indigo-400">
          Apply Calibration
        </button>
      </form>

      {status && <p className="mt-3 text-sm text-indigo-200">{status}</p>}
    </section>
  );
}
