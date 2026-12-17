import { validCheckoutUrl } from './cart-data.js?v=20261217b';

let loading;
export function loadCheckout() {
  return loading ??= import('https://cdn.shopify.com/checkout-kit/v4/checkout-kit.js')
    .then(kit => kit.loadComponents(['shopify-checkout']))
    .catch(() => false);
}

// Call synchronously from a click so browsers retain user activation.
export function presentCheckout(url, onComplete, onClose) {
  if (!validCheckoutUrl(url)) throw Error('Invalid checkout address');
  if (!customElements.get('shopify-checkout')) {
    location.assign(url);
    return;
  }
  const popup = document.createElement('shopify-checkout');
  popup.target = 'popup';
  popup.src = url;
  popup.setAttribute('telemetry', 'false');
  popup.style.setProperty('--shopify-checkout-dialog-width', '720');
  popup.style.setProperty('--shopify-checkout-dialog-height', '840');
  let completed = false;
  popup.addEventListener('complete', () => {
    completed = true;
    // Close the Shopify window before navigating away from its controller.
    try {
      popup.close();
      window.focus();
    } finally {
      onComplete();
      location.assign('/checkout-return#shopify');
    }
  }, { once: true });
  popup.addEventListener('close', () => {
    popup.remove();
    if (!completed) onClose();
  }, { once: true });
  popup.addEventListener('error', () => {
    if (completed) return;
    popup.remove();
    onClose();
    location.assign(url);
  }, { once: true });
  document.body.append(popup);
  try { popup.open(); }
  catch {
    popup.remove();
    location.assign(url);
  }
}

// Only the person holding a Shopify draft link can open the preview.
// Keep its token out of source, HTTP requests to Pages and cart storage.
export function previewCheckout() {
  const match = /^#test-checkout=([a-f0-9]{32})$/.exec(location.hash);
  if (!match) return;
  history.replaceState(history.state, '', location.pathname + location.search);
  const url = 'https://wvbrfa-cs.myshopify.com/82811584753/invoices/' + match[1];
  const demo = document.createElement('dialog');
  demo.className = 'cart-dialog';
  Object.assign(demo.style, { inset: '0', margin: 'auto', height: 'fit-content', width: 'min(92vw, 440px)', border: '1px solid #393939' });
  demo.setAttribute('aria-labelledby', 'test-title');
  demo.innerHTML = '<header><h2 id="test-title">Checkout preview</h2><button class="cart-close" aria-label="Close">×</button></header>' +
    '<div class="cart-bottom"><p>LIFTERA · Private test order</p>' +
    '<p class="cart-closed">Use a Shopify test card only. Your preview cart stays separate.</p>' +
    '<button class="button button-primary" >Open test checkout ↗</button></div>';
  document.body.append(demo);
  demo.querySelector('.cart-close').onclick = () => demo.close();
  demo.onclose = () => demo.remove();
  demo.showModal();
  const button = demo.querySelector('.button');
  // Draft invoices work while the store is locked, but do not provide
  // Checkout Kit completion events. Never infer payment from window closure.
  let child;
  let poll;
  const message = demo.querySelector('.cart-closed');
  const original = message.textContent;
  demo.addEventListener('close', () => clearInterval(poll));
  button.onclick = () => {
    if (child && !child.closed) return child.focus();
    const w = Math.min(720, screen.availWidth);
    const h = Math.min(840, screen.availHeight);
    const left = Math.round(window.screenX + (outerWidth - w) / 2);
    const top = Math.max(0, Math.round(window.screenY + (outerHeight - h) / 2));
    child = window.open('', '_blank', 'popup,width=' + w + ',height=' + h + ',left=' + left + ',top=' + top);
    if (!child) {
      location.assign(url);
      return;
    }
    child.opener = null;
    child.location.replace(url);
    message.textContent = 'Continue in the Shopify window. Use a test card only.';
    button.textContent = 'Return to checkout ↗';
    clearInterval(poll);
    poll = setInterval(() => {
      if (!child.closed) return;
      clearInterval(poll);
      message.textContent = original;
      button.textContent = 'Open test checkout ↗';
      button.focus();
    }, 500);
  };
}
