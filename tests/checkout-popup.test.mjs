import test from 'node:test';
import assert from 'node:assert/strict';
import { presentCheckout } from '../assets/js/checkout-popup.js';

test('only a completed order dismisses Shopify and brings the receipt forward', () => {
  const calls = [];
  let popup;
  globalThis.customElements = { get: () => true };
  globalThis.document = {
    createElement: () => Object.assign(new EventTarget(), {
      style: { setProperty() {} }, setAttribute() {}, open() {}, remove() {},
      close() {
        calls.push('dismiss');
        this.dispatchEvent(new Event('close'));
      }
    }),
    body: { append(element) { popup = element; } }
  };
  globalThis.window = { focus: () => calls.push('focus') };
  globalThis.location = { assign: url => calls.push(url) };
  const open = () => presentCheckout('https://wvbrfa-cs.myshopify.com/cart/c/fixture',
    () => calls.push('clear cart'), () => calls.push('resume cart'));
  open();
  popup.dispatchEvent(new Event('close'));
  assert.deepEqual(calls, ['resume cart']);
  calls.length = 0;
  open();
  popup.dispatchEvent(new Event('complete'));
  popup.dispatchEvent(new Event('error'));
  assert.deepEqual(calls, ['dismiss', 'focus', 'clear cart', '/checkout-return#shopify']);
});
