(() => {
  const revealLinkedSection = () => {
    const id = location.hash.slice(1);
    if (!['product-demos', 'product-specifications', 'product-faq', 've-purchase'].includes(id)) return;
    const panel = document.getElementById(id);
    if (panel?.tagName === 'DETAILS') panel.open = true;
  };
  window.addEventListener('hashchange', revealLinkedSection);
  revealLinkedSection();
  const image = document.getElementById('drop-photo');
  const thumbnails = document.querySelector('.drop-thumbnails');
  if (!image || !thumbnails) return;
  if (typeof HTMLDialogElement !== 'undefined') {
    const zoom = document.createElement('button');
    zoom.type = 'button';
    zoom.className = 'photo-zoom';
    zoom.setAttribute('aria-haspopup', 'dialog');
    zoom.setAttribute('aria-label', 'Enlarge product photo');
    zoom.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 6v8M6 10h8"/></svg>';
    image.after(zoom);
    const viewer = document.createElement('dialog');
    viewer.className = 'photo-viewer';
    viewer.setAttribute('aria-label', 'Product photo');
    viewer.innerHTML = '<div><button type="button" aria-label="Zoom in">Zoom in</button><button type="button" aria-label="Close photo" autofocus>×</button></div><section><img alt=""></section>';
    document.body.append(viewer);
    const [toggle, close] = viewer.querySelectorAll('button');
    const photo = viewer.querySelector('img');
    const pane = viewer.querySelector('section');
    function enlarge(on) {
      pane.classList.toggle('enlarged', on);
      toggle.textContent = on ? 'Zoom out' : 'Zoom in';
      toggle.setAttribute('aria-label', toggle.textContent);
      pane.scrollLeft = (pane.scrollWidth - pane.clientWidth) / 2;
      pane.scrollTop = (pane.scrollHeight - pane.clientHeight) / 2;
    }
    zoom.onclick = () => {
      photo.src = image.src;
      photo.alt = image.alt;
      viewer.showModal();
      enlarge(false);
    };
    image.onclick = () => zoom.click();
    toggle.onclick = photo.onclick = () => enlarge(!pane.classList.contains('enlarged'));
    close.onclick = () => viewer.close();
    viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  }
  thumbnails.hidden = false;
  thumbnails.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-photo]');
    if (!button || !thumbnails.contains(button)) return;
    image.srcset = button.dataset.srcset || '';
    image.src = button.dataset.photo;
    image.alt = button.dataset.alt;
    thumbnails.querySelectorAll('button').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  });
})();
