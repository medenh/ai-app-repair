export function makeState() {
  return { status: 'idle', message: '', text: 'Please send the project handoff.', saved: null };
}

// Deterministic teaching stub. No network, database or platform SDK is used.
export function makeSaveStub({ failFirst = true, delay = 350 } = {}) {
  const rows = [];
  let attempts = 0;
  return {
    rows,
    get attempts() { return attempts; },
    async save(text) {
      attempts += 1;
      const thisAttempt = attempts;
      await new Promise(resolve => setTimeout(resolve, delay));
      if (failFirst && thisAttempt === 1) return { ok: false, status: 503 };
      const row = { id: `DEMO-${rows.length + 1}`, text };
      rows.push(row);
      return { ok: true, data: row };
    }
  };
}
