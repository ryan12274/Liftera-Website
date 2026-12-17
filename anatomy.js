// Highlight the nearest note without intercepting scrolling or anchor navigation.
(() => {
  const scene = document.getElementById('anatomy');
  if (!scene) return;
  const pins = [...scene.querySelectorAll('.part-pin')];
  const notes = pins.map(pin => document.getElementById(pin.hash.slice(1)));
  const frame = scene.querySelector('.anatomy-frame');
  let current = -1;
  let pending = false;
  function update() {
    pending = false;
    const bounds = scene.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;
    const top = getComputedStyle(frame).position === 'sticky' && matchMedia('(max-width: 760px)').matches
      ? frame.getBoundingClientRect().bottom : 76;
    const center = (top + innerHeight) / 2;
    const distances = notes.map(note => {
      const rect = note.getBoundingClientRect();
      return Math.abs(rect.top + rect.height / 2 - center);
    });
    const next = distances.indexOf(Math.min(...distances));
    if (current === next) return;
    current = next;
    pins.forEach((pin, i) => {
      if (i === current) pin.setAttribute('aria-current','location');
      else pin.removeAttribute('aria-current');
      notes[i].classList.toggle('in-view', i === current);
    });
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  update();
})();
