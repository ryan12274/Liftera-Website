// Advisory only. No cart reads, form submissions, or storage.
export function suggestLength(height) {
  if (!height) return 'pending';
  const inches = Number(height);
  if (!Number.isInteger(inches) || inches < 60) return 'check';
  return inches < 67 ? 'short' : 'long';
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-fit-finder]').forEach(finder => {
    const height = finder.querySelector('#fit-height');
    const output = finder.querySelector('output');
    function refresh() {
      const result = suggestLength(height.value);
      output.textContent = finder.dataset[result];
      output.classList.toggle('has-size', result === 'short' || result === 'long');
    }
    height.addEventListener('change', refresh);
    window.addEventListener('pageshow', refresh);
    refresh();
    finder.hidden = false;
  });
}
