import test from 'node:test';
import assert from 'node:assert/strict';
import { VARIANTS, validateLines, restoreCart, cartSubtotal, checkoutUrl } from '../cart-data.js';
import { onRequest } from '../functions/api/shopify-checkout.js';
const lines = [{ id: VARIANTS[0].id, quantity: 2 }, { id: VARIANTS[1].id, quantity: 1 }];
const origin = 'https://preview.lifterashop.pages.dev';
const request = (body, options = {}) => new Request((options.origin || origin) + '/api/shopify-checkout', {
  method: 'POST', headers: { Origin: options.sender || options.origin || origin, 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
});
test('two real Shopify variants produce exact totals and a direct checkout URL', () => {
  assert.equal(cartSubtotal(lines), 8397);
  assert.equal(checkoutUrl(lines), 'https://wvbrfa-cs.myshopify.com/cart/67791552905457:2,67798868328689:1');
  assert.equal(new URL(checkoutUrl(lines)).searchParams.has('storefront'), false);
});
test('cart rejects price injection, unknown variants, duplicate sizes and invalid quantities', () => {
  for (const bad of [[], null, [{ id: 'unknown', quantity: 1 }], [{ ...lines[0], price: 1 }], [lines[0], lines[0]],
    [{ ...lines[0], quantity: 0 }], [{ ...lines[0], quantity: -1 }], [{ ...lines[0], quantity: 1.5 }],
    [{ ...lines[0], quantity: '1' }], [{ ...lines[0], quantity: 20 }, lines[1]]]) assert.throws(() => validateLines(bad));
  assert.deepEqual(restoreCart('{bad'), []);
  assert.deepEqual(restoreCart(JSON.stringify([{ ...lines[0], quantity: 9999 }])), []);
  assert.deepEqual(restoreCart(JSON.stringify(lines)), lines);
});
test('preview and production remain closed even if the environment flag is accidentally enabled', async () => {
  for (const host of [origin, 'https://abc12345.lifterashop.pages.dev', 'https://liftera.shop', 'https://www.liftera.shop']) {
    const get = await onRequest({ request: new Request(host + '/api/shopify-checkout'), env: { SHOPIFY_CHECKOUT_OPEN: 'true' } });
    assert.equal((await get.json()).open, false);
    const response = await onRequest({ request: request({ lines, acceptedTerms: '2026-12-08' }, { origin: host }), env: { SHOPIFY_CHECKOUT_OPEN: 'true' } });
    assert.equal(response.status, 409);
    assert.equal((await response.text()).includes('checkoutUrl'), false);
  }
});
test('checkout rejects foreign origins, malformed input, stale terms and unsupported methods', async () => {
  const body = { lines, acceptedTerms: '2026-12-08' };
  assert.equal((await onRequest({ request: request(body, { sender: 'https://example.com' }) })).status, 403);
  assert.equal((await onRequest({ request: request(body, { origin: 'https://example.com' }) })).status, 403);
  for (const input of [{ ...body, total: 1 }, { lines, acceptedTerms: 'old' }, { lines, acceptedTerms: '2026-12-03' }, { ...body, lines: [{ id: '1', quantity: 1 }] }]) {
    assert.equal((await onRequest({ request: request(input) })).status, 400);
  }
  assert.equal((await onRequest({ request: request({ padding: 'x'.repeat(2100) }) })).status, 413);
  assert.equal((await onRequest({ request: new Request(origin + '/api/shopify-checkout', { method: 'DELETE' }) })).status, 405);
});
