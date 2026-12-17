(() => {
  const intro = document.getElementById('brand-intro');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!intro || typeof intro.showModal !== 'function' || location.hash ||
      reduced.matches ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;
  try {
    if (sessionStorage.getItem('liftera-intro-v4')) return;
    sessionStorage.setItem('liftera-intro-v4', 'seen');
  } catch { return; }
  const previous = document.activeElement;
  let timer, exitTimer, failSafe, leaving = false;
  const close = () => {
    clearTimeout(timer);
    clearTimeout(exitTimer);
    clearTimeout(failSafe);
    if (intro.open) intro.close();
  };
  const finish = (event) => {
    if (leaving || !intro.open) return;
    leaving = true;
    clearTimeout(timer);
    if (reduced.matches) { close(); return; }
    if (event) intro.classList.add('is-skipped');
    intro.classList.add('is-leaving');
    // Close after the fade completes, with a fallback if the event is interrupted.
    exitTimer = setTimeout(close, 700);
  };
  intro.addEventListener('transitionend', event => {
    if (leaving && event.target === intro && event.propertyName === 'opacity') close();
  });
  intro.addEventListener('cancel', event => { event.preventDefault(); finish(event); });
  intro.addEventListener('close', () => {
    clearTimeout(timer);
    clearTimeout(exitTimer);
    clearTimeout(failSafe);
    if (previous && previous !== document.body) previous.focus({ preventScroll: true });
  });
  reduced.addEventListener('change', event => { if (event.matches) close(); });
  intro.querySelector('button').addEventListener('click', finish);
  intro.showModal();
  failSafe = setTimeout(close, 6000);
  // Settle the heading font before starting so its size does not jump mid-animation.
  Promise.race([document.fonts.ready, new Promise(resolve => setTimeout(resolve, 100))]).then(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (leaving || !intro.open) return;
      intro.classList.add('is-playing');
      timer = setTimeout(finish, 1600);
    }));
  });
})();
