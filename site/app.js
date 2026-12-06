const form = document.querySelector('#brief-form');
const output = document.querySelector('#brief-output');
const text = document.querySelector('#brief-text');
const status = document.querySelector('#brief-status');
const consent = document.querySelector('#public-consent');
const link = document.querySelector('#open-request');
function syncPublicLink() {
  link.setAttribute('aria-disabled', String(!consent.checked));
  if (consent.checked) {
    link.href = `https://github.com/medenh/ai-app-repair/issues/new?title=${encodeURIComponent('[Scope check] One app issue')}&body=${encodeURIComponent(text.value)}`;
  } else { link.href = '#'; }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  text.value = `Repair scope request — $149 per accepted issue\n\nBuilder / stack: ${document.querySelector('#stack').value}\n\nSymptom / error:\n${document.querySelector('#symptom').value.trim()}\n\nReproduction, expected and actual result:\n${document.querySelector('#steps').value.trim()}\n\nEnvironment:\n${document.querySelector('#environment').value.trim() || 'Not yet supplied'}\n\nPlease check whether this fits one bounded issue before any payment. Source access, acceptance check, delivery date and AI/data-processing restrictions still need agreement.\n\nThis is a public-safe summary. No credentials, private source or customer data are attached.`;
  output.hidden = false;
  consent.checked = false;
  syncPublicLink();
  status.textContent = 'Brief built locally. Nothing has been sent. Review it before sharing.';
});
consent.addEventListener('change', syncPublicLink);
link.addEventListener('click', event => { if (!consent.checked) event.preventDefault(); });
document.querySelector('#copy-brief').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(text.value); status.textContent = 'Brief copied. Nothing has been sent.'; }
  catch { text.focus(); text.select(); status.textContent = 'Select and copy the brief manually. Nothing has been sent.'; }
});
document.querySelector('#download-brief').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([text.value], { type: 'text/plain;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = 'repair-scope-brief.txt'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Brief downloaded. Nothing has been sent.';
});
