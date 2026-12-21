import { loadCheckout, presentCheckout, previewCheckout } from './checkout-popup.js?v=20261217c';
import { validCheckoutUrl, VARIANTS, CART_LIMIT, POLICY_VERSION, isPreview, restoreCart, validateLines, cartSubtotal, money, SHIPPING_CENTS, totalBeforeTax } from './cart-data.js?v=20261221';

const header = document.querySelector('.site-header');
if (header && typeof HTMLDialogElement !== 'undefined') {
  const preview = isPreview(location.hostname);
  if (preview) {
    const key = /^#checkout-trial=([a-f0-9]{64})$/.exec(location.hash)?.[1];
    if (key) history.replaceState(null, '', location.pathname + location.search);
    const headers = key ? { Authorization: 'Bearer ' + key } : {};
    const allowed = key && await fetch('/api/shopify-checkout', { headers, signal: AbortSignal.timeout(6000) })
      .then(response => response.json()).then(config => config.test === true).catch(() => false);
    initializeCart(!!allowed, allowed ? headers : null);
    previewCheckout();
  }
  else {
    const config = await fetch('/api/shopify-checkout', { cache: 'no-store', signal: AbortSignal.timeout(8000) })
      .then(r => r.ok ? r.json() : null).catch(() => null);
    if (config?.open === true) initializeCart(true);
  }
}

function initializeCart(open, trial = null) {
  if (!document.querySelector('link[href^="storefront.css"],link[href^="/storefront.css"]')) {
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = '/storefront.css?v=20261216a';
    document.head.append(style);
  }
  if (open && !trial) {
    document.querySelectorAll('.top-buy, .mobile-buy a, .launch-actions a.launch-buy').forEach(link => {
      link.firstChild.textContent = 'Preorder ';
      link.href = '/drop-chain#physical-product';
    });
  }
  const storageKey = trial ? 'liftera-trial-cart' : 'liftera-physical-cart-v1';
  let lines = [];
  try { lines = restoreCart(sessionStorage.getItem(storageKey)); } catch {}
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'physical-cart-trigger';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', 'physical-cart');
  trigger.innerHTML = '<svg viewBox="0 0 20 22" fill="none" aria-hidden="true"><path d="M2 7h16l1 14H1L2 7ZM6 7V5a4 4 0 0 1 8 0v2" stroke="currentColor" stroke-width="1.4"/></svg><span class="physical-cart-word">Cart</span><span class="physical-cart-count">0</span>';
  header.insertBefore(trigger, header.querySelector('.mobile-menu'));
  const dialog = document.createElement('dialog');
  dialog.id = 'physical-cart';
  dialog.className = 'cart-dialog';
  dialog.setAttribute('aria-labelledby', 'cart-title');
  dialog.innerHTML = `<header><div><h2 id="cart-title">Your cart.</h2><p>${open ? 'Physical product preorder' : 'Preview only · no order or reservation'}</p></div><button class="cart-close" type="button" aria-label="Close cart" autofocus>×</button></header>
    <div class="cart-lines"></div><p class="cart-status" role="status" aria-live="polite"></p>
    <div class="cart-bottom" hidden><div class="cart-subtotal"><span>Subtotal</span><strong class="cart-total"></strong></div>
    <div class="cart-subtotal"><span>Flat shipping</span><span>${money(SHIPPING_CENTS)}</span></div>
    <div class="cart-subtotal cart-estimate"><span>Total before tax</span><strong class="cart-before-tax" aria-live="polite"></strong></div>
    <p>Lower 48 states and D.C. only. Applicable tax is calculated at checkout.</p>
    <p>Preorder estimate: ships late January 2027. Attachment only; belt and plates not included.</p>
    <p class="cart-closed" ${open ? 'hidden' : ''}>Preorders are closed. Your cart does not reserve stock.</p>
    <label class="cart-terms" ${open ? '' : 'hidden'}><input type="checkbox"><span>I have read the <a href="/preorder-policy">preorder &amp; return terms</a>, including the estimated shipment window, full payment now, and cancellation before shipment.</span></label>
    <button class="button button-primary cart-checkout" type="button" ${open ? '' : 'hidden'} disabled>${open ? 'Continue to secure checkout →' : 'Checkout not open yet'}</button>
    <a class="button button-secondary cart-launch" href="/index.html#waitlist" ${open ? 'hidden' : ''}>Notify me when preorders open</a>
    <button class="cart-continue" type="button">Continue shopping</button>
    <p class="cart-final-note">VE educational purchases use a separate checkout.</p></div>`;
  if (trial) {
    dialog.querySelector('header p').textContent = 'Shopify test · No shipment';
    dialog.querySelector('.cart-terms span').textContent = 'I’m testing checkout with a Shopify test card only.';
  }
  document.body.append(dialog);
  const list = dialog.querySelector('.cart-lines');
  const status = dialog.querySelector('.cart-status');
  const checkout = dialog.querySelector('.cart-checkout');
  const terms = dialog.querySelector('.cart-terms input');
  const show = () => {
    header.querySelectorAll('.mobile-menu').forEach(menu => { menu.open = false; });
    if (open) loadCheckout();
    render();
    if (!dialog.open) {
      document.documentElement.classList.add('physical-cart-open');
      dialog.showModal();
    }
  };
  const close = () => dialog.close();
  dialog.addEventListener('close', () => document.documentElement.classList.remove('physical-cart-open'));
  trigger.addEventListener('click', show);
  dialog.querySelector('.cart-close').addEventListener('click', close);
  dialog.querySelector('.cart-continue').addEventListener('click', close);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close();
    }
  });
  dialog.querySelector('.cart-launch').addEventListener('click', close);
  let pending;
  let prepared;
  const label = checkout.textContent;
  function resetCheckout() {
    pending?.abort();
    pending = prepared = null;
    checkout.textContent = label;
    checkout.disabled = !open || !terms.checked || !lines.length;
  }
  terms.addEventListener('change', () => {
    resetCheckout();
    if (!checkout.disabled) prepareCheckout();
  });
  dialog.addEventListener('close', () => { terms.checked = false; resetCheckout(); });
  function save() {
    try { sessionStorage.setItem(storageKey, JSON.stringify(lines)); } catch {}
    terms.checked = false;
    resetCheckout();
    status.textContent = '';
    render();
  }
  function render(focus) {
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    trigger.querySelector('.physical-cart-count').textContent = count;
    trigger.setAttribute('aria-label', 'Physical product cart, ' + count + (count === 1 ? ' item' : ' items'));
    list.replaceChildren();
    dialog.querySelector('.cart-bottom').hidden = !count;
    checkout.disabled = !!pending || !open || !terms.checked || !count;
    if (!count) {
      const empty = document.createElement('div');
      empty.className = 'cart-empty';
      empty.innerHTML = '<p>Your cart is waiting.</p><p>Explore our first product and choose the length that fits your setup.</p><a href="/drop-chain#physical-product">Explore Drop Chain →</a>';
      list.append(empty);
      empty.querySelector('a').addEventListener('click', close);
      if (focus) dialog.querySelector('.cart-close').focus();
      return;
    }
    dialog.querySelector('.cart-total').textContent = money(cartSubtotal(lines)) + ' USD';
    dialog.querySelector('.cart-before-tax').textContent = money(totalBeforeTax(lines)) + ' USD';
    for (const line of lines) {
      const variant = VARIANTS.find(v => v.id === line.id);
      const article = document.createElement('article');
      article.className = 'cart-line';
      article.innerHTML = `<img src="/media/drop-chain-640.webp" width="70" height="76" alt="Drop Chain"><div><h3>Drop Chain</h3><p>${variant.name} · ${variant.length}</p><p>${money(variant.priceCents)} USD each</p><strong class="cart-line-total">${money(variant.priceCents * line.quantity)}</strong><div class="cart-line-controls"><button type="button" data-action="minus" aria-label="Decrease ${variant.name} quantity">−</button><output aria-label="${variant.name} quantity">${line.quantity}</output><button type="button" data-action="plus" aria-label="Increase ${variant.name} quantity" ${count >= CART_LIMIT ? 'disabled' : ''}>+</button><button type="button" class="cart-remove" data-action="remove" aria-label="Remove ${variant.name}">Remove</button></div></div>`;
      for (const button of article.querySelectorAll('button')) {
        button.dataset.id = line.id;
        button.addEventListener('click', () => {
          const action = button.dataset.action;
          if (action === 'remove' || (action === 'minus' && line.quantity === 1)) lines = lines.filter(l => l.id !== line.id);
          else line.quantity += action === 'plus' ? 1 : -1;
          save();
          const next = list.querySelector(`[data-id="${line.id}"][data-action="${action}"]:not(:disabled)`);
          (next || list.querySelector('button') || dialog.querySelector('.cart-close')).focus();
        });
      }
      list.append(article);
    }
    if (count >= CART_LIMIT) status.textContent = 'Your cart has reached 20 attachments. Cart contents do not reserve stock.';
  }
  const selector = document.getElementById('physical-selector');
  if (selector) {
    selector.hidden = false;
    const preview = document.getElementById('purchase-preview');
    if (preview) {
      preview.hidden = false;
      preview.open = open;
      preview.classList.toggle('is-live', open);
      preview.querySelector('summary').hidden = open;
    }
    document.querySelectorAll('[data-closed-preorder]').forEach(element => { element.hidden = open; });
    const availability = document.querySelector('[data-preorder-status]');
    if (availability) availability.textContent = open ? 'Preorder · estimated shipment late January 2027' : 'Preorders are not open yet.';
    const note = selector.querySelector('.selector-note');
    if (open && note) note.textContent = 'Preorder item. Estimated shipment: Late January 2027. Transit time is additional.';
    selector.querySelector('[data-cart-mode]').textContent = open ? 'Preorder' : 'Cart preview';
    if (trial) {
      if (availability) availability.textContent = 'Private checkout test · Preorders closed';
      if (note) note.textContent = 'Use a Shopify test card only. No product will ship.';
      selector.querySelector('[data-cart-mode]').textContent = 'Test checkout';
    }
    const form = selector.querySelector('form');
    const bar = document.querySelector('.mobile-buy');
    if (bar && preview) {
      const link = bar.querySelector('a');
      const title = bar.querySelector('strong');
      const selected = () => VARIANTS.find(v => v.id === form.elements.size.value);
      const updateBar = () => {
        const size = selected();
        title.textContent = size ? 'Drop Chain · ' + size.length.split(' ')[0] + '″' : 'Drop Chain';
        link.textContent = size ? 'Add to cart' : open ? 'Preorder' : 'View sizes';
      };
      form.addEventListener('change', updateBar);
      window.addEventListener('pageshow', updateBar);
      updateBar();
      for (const action of [link, document.querySelector('.top-buy')]) {
        action?.addEventListener('click', event => {
          event.preventDefault();
          preview.open = true;
          if (action === link && selected()) form.requestSubmit();
          else selector.scrollIntoView({block:'center'});
        });
      }
    }
    const message = selector.querySelector('.selector-status');
    form.addEventListener('submit', event => {
      event.preventDefault();
      const input = new FormData(form);
      const id = String(input.get('size') || '');
      const quantity = Number(input.get('quantity'));
      const next = lines.map(line => ({ ...line }));
      const existing = next.find(line => line.id === id);
      if (existing) existing.quantity += quantity;
      else next.push({ id, quantity });
      try {
        lines = validateLines(next);
        message.textContent = '';
        save();
        show();
      } catch (error) { message.textContent = error.message; }
    });
  }
  async function prepareCheckout() {
    if (!open || !terms.checked || !lines.length) return;
    const controller = pending = new AbortController();
    checkout.disabled = true;
    checkout.textContent = 'Connecting to Shopify…';
    status.textContent = '';
    try {
      const response = await fetch('/api/shopify-checkout', {
        method: 'POST', headers: { ...trial, 'Content-Type': 'application/json' },
        body: JSON.stringify({ lines, acceptedTerms: POLICY_VERSION }), signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)])
      });
      const result = await response.json();
      if (controller !== pending) return;
      if (!response.ok) throw Error(result.message || 'Checkout is temporarily unavailable. Please try again.');
      const target = new URL(result.checkoutUrl);
      if (!validCheckoutUrl(target.href)) throw Error('Checkout is temporarily unavailable.');
      prepared = target.href;
      checkout.textContent = label;
    } catch (error) {
      if (controller !== pending) return;
      status.textContent = error.name === 'TimeoutError' ? 'The connection took too long. Your cart is still here.' : error.message;
      checkout.textContent = 'Retry connection';
    } finally {
      if (controller === pending) {
        pending = null;
        checkout.disabled = !terms.checked;
      }
    }
  }
  checkout.addEventListener('click', () => {
    if (!open || !terms.checked || !lines.length || pending) return;
    if (!prepared) return prepareCheckout();
    presentCheckout(prepared, () => {
      lines = [];
      save();
      close();
    }, () => { if (dialog.open) checkout.focus(); });
  });
  render();
}
