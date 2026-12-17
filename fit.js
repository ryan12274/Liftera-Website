// Advisory only. No cart reads, form submissions, or storage.
export function suggestLength(height, belt) {
  if (!height || !belt) return 'pending';
  if (belt === 'none') return 'needsBelt';
  if (belt !== 'confirmed' || height === 'other') return 'check';
  const inches = Number(height);
  if (!Number.isInteger(inches) || inches < 60) return 'check';
  return inches < 67 ? 'short' : 'long';
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-fit-finder]').forEach(finder => {
    const height = finder.querySelector('#fit-height');
    const belt = finder.querySelector('#fit-belt');
    const output = finder.querySelector('output');
    function refresh() {
      const result = suggestLength(height.value, belt.value);
      output.textContent = finder.dataset[result];
      output.classList.toggle('has-size', result === 'short' || result === 'long');
    }
    finder.addEventListener('change', refresh);
    window.addEventListener('pageshow', refresh);
    refresh();
    finder.hidden = false;
  });
}
