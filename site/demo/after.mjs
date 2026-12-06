export async function submitAfter(state, save, render = () => {}) {
  if (state.status === 'pending' || state.status === 'success') return;
  const text = state.text.trim();
  if (!text) {
    state.status = 'error';
    state.message = 'Enter a request before sending.';
    render();
    return;
  }
  state.status = 'pending';
  state.message = 'Saving your request…';
  render();
  try {
    const result = await save(text);
    if (!result?.ok || !result.data?.id) throw new Error('Save not confirmed');
    state.saved = result.data;
    state.status = 'success';
    state.message = `Saved as ${result.data.id}. Your request is on the list.`;
    state.text = '';
  } catch {
    state.status = 'error';
    state.message = 'Could not save. Your text is still here. Try again.';
  }
  render();
}
