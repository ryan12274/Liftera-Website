(() => {
  const intro = document.getElementById('brand-intro');
  if (!intro || typeof intro.showModal !== 'function' || location.hash ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;
  try {
    if (sessionStorage.getItem('liftera-intro-v1')) return;
    sessionStorage.setItem('liftera-intro-v1', 'seen');
  } catch { return; }
  const previous = document.activeElement;
  let timer;
  const finish = () => {
    clearTimeout(timer);
    if (intro.open) intro.close();
  };
  intro.addEventListener('close', () => {
    clearTimeout(timer);
    if (previous && previous !== document.body) previous.focus({ preventScroll: true });
  });
  intro.querySelector('button').addEventListener('click', finish);
  intro.showModal();
  timer = setTimeout(finish, 2400);
})();
