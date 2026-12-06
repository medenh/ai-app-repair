// Deliberately faulty synthetic example: optimistic success without confirmation.
export async function submitBefore(state, save, render = () => {}) {
  if (!state.text.trim()) return;
  const pending = save(state.text);
  state.status = 'success';
  state.message = 'Saved. Your request is on the list.';
  state.text = '';
  render();
  await pending; // The unsuccessful response is never checked.
  render();
}
