const photo = document.querySelector('.walkthrough dialog');
if (photo?.showModal) {
  const image = photo.querySelector('img');
  const title = photo.querySelector('strong');
  for (const link of document.querySelectorAll('.walkthrough .closeup')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      title.textContent = link.closest('li').querySelector('h3').textContent;
      photo.showModal();
    });
  }
  photo.addEventListener('click', (event) => {
    if (event.target === photo) photo.close();
  });
}
