import { makeState, makeSaveStub } from './shared.mjs';
import { submitBefore } from './before.mjs';
import { submitAfter } from './after.mjs';

for (const kind of ['before', 'after']) {
  const panel = document.querySelector(`#${kind}`);
  let state, api;
  const form = panel.querySelector('form');
  const input = panel.querySelector('textarea');
  const button = panel.querySelector('button[type="submit"]');
  const status = panel.querySelector('[role="status"]');
  const count = panel.querySelector('[data-count]');
  const attempts = panel.querySelector('[data-attempts]');
  const record = panel.querySelector('[data-record]');
  function render() {
    input.value = state.text;
    input.disabled = state.status === 'pending' || state.status === 'success';
    button.disabled = state.status === 'pending' || state.status === 'success';
    button.textContent = state.status === 'pending' ? 'Saving…' : state.status === 'error' ? 'Retry request' : state.status === 'success' ? 'Submitted' : 'Send request';
    status.textContent = state.message || 'Ready. The first save attempt will fail in this demo.';
    status.dataset.state = state.status;
    count.textContent = String(api.rows.length);
    attempts.textContent = String(api.attempts);
    record.textContent = api.rows.length ? `${api.rows[0].id}: ${api.rows[0].text}` : 'No request stored.';
    form.setAttribute('aria-busy', String(state.status === 'pending'));
  }
  function reset() { state = makeState(); api = makeSaveStub(); render(); }
  input.addEventListener('input', () => { state.text = input.value; });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    state.text = input.value;
    await (kind === 'before' ? submitBefore : submitAfter)(state, api.save, render);
  });
  panel.querySelector('[data-reset]').addEventListener('click', reset);
  reset();
}
