import test from 'node:test';
import assert from 'node:assert/strict';
import { VARIANTS, validateLines, restoreCart, cartSubtotal } from '../assets/js/cart-data.js';
import { onRequest, createCheckout } from '../functions/api/shopify-checkout.js';
const lines = [{ id: VARIANTS[0].id, quantity: 2 }, { id: VARIANTS[1].id, quantity: 1 }];
const origin = 'https://preview.lifterashop.pages.dev';
const request = (body, options = {}) => new Request((options.origin || origin) + '/api/shopify-checkout', {
  method: 'POST', headers: { Origin: options.sender || options.origin || origin, 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
});
const url = 'https://wvbrfa-cs.myshopify.com/cart/c/test?key=fixture';
function shopify(change = () => {}) {
  return async (_, options) => {
    const { lines } = JSON.parse(options.body).variables;
    const nodes = lines.map(({ merchandiseId, quantity, attributes }) => ({
      merchandise: { id: merchandiseId }, quantity, attributes
    }));
    const cartCreate = { cart: { checkoutUrl: url, lines: { nodes } }, warnings: [], userErrors: [] };
    change(cartCreate, nodes);
    return Response.json({ data: { cartCreate } });
  };
}
test('mixed sizes use one stock item and distinct packing instructions', async () => {
  assert.equal(cartSubtotal(lines), 8397);
  assert.equal(await createCheckout(lines, shopify((_, nodes) => {
    assert.deepEqual(nodes.map(n => [n.merchandise.id, n.quantity, ...n.attributes.map(a => a.value)]), [
      ['gid://shopify/ProductVariant/68064017416433', 2, 'Small–Medium', '48 in overall'],
      ['gid://shopify/ProductVariant/68064017416433', 1, 'Medium–Large', '60 in overall']
    ]);
    nodes.reverse();
  })), url);
  for (const line of lines) assert.equal(await createCheckout([{ ...line, quantity: 20 }], shopify()), url);
});
test('never redirect to a partial, merged, relabeled or untrusted checkout', async () => {
  for (const change of [
    (_, n) => n.pop(), (_, n) => n[0].quantity--, (_, n) => n[0].attributes.pop(),
    (_, n) => n[0].merchandise.id = 'wrong', r => r.warnings.push({ code: 'SHORTAGE' }),
    r => r.userErrors.push({ message: 'Unavailable' })
  ]) assert.equal(await createCheckout(lines, shopify(change)), null);
  await assert.rejects(createCheckout(lines, shopify(r => r.cart.checkoutUrl = 'https://example.org/checkouts/test')));
  await assert.rejects(createCheckout(lines, async () => Response.json({ errors: [{ message: 'Locked' }] })));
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
    const response = await onRequest({ request: request({ lines, acceptedTerms: '2026-12-21' }, { origin: host }), env: { SHOPIFY_CHECKOUT_OPEN: 'true' } });
    assert.equal(response.status, 409);
    assert.equal((await response.text()).includes('checkoutUrl'), false);
  }
});
test('checkout rejects foreign origins, malformed input, stale terms and unsupported methods', async () => {
  const body = { lines, acceptedTerms: '2026-12-21' };
  assert.equal((await onRequest({ request: request(body, { sender: 'https://example.com' }) })).status, 403);
  assert.equal((await onRequest({ request: request(body, { origin: 'https://example.com' }) })).status, 403);
  for (const input of [{ ...body, total: 1 }, { lines, acceptedTerms: 'old' }, { lines, acceptedTerms: '2026-12-17' }, { ...body, lines: [{ id: '1', quantity: 1 }] }]) {
    assert.equal((await onRequest({ request: request(input) })).status, 400);
  }
  assert.equal((await onRequest({ request: request({ padding: 'x'.repeat(2100) }) })).status, 413);
  assert.equal((await onRequest({ request: new Request(origin + '/api/shopify-checkout', { method: 'DELETE' }) })).status, 405);
});

test('private trial requires preview, a current key and a separate test item', async () => {
  const key = 'a'.repeat(64);
  const config = { TEST_CHECKOUT_KEY: key, TEST_VARIANT_ID: '12345678901234',
    TEST_CHECKOUT_EXPIRES: new Date(Date.now() + 60000).toISOString() };
  async function access(host, token, env = config) {
    const request = new Request(host + '/api/shopify-checkout', { headers: { Authorization: 'Bearer ' + token } });
    const result = await (await onRequest({ request, env })).json();
    assert.equal(result.open, false);
    return result.test;
  }
  assert.equal(await access(origin, key), true);
  assert.equal(await access('https://liftera.shop', key), false);
  assert.equal(await access(origin, 'wrong'), false);
  assert.equal(await access(origin, key, { ...config, TEST_CHECKOUT_EXPIRES: '2000-01-01' }), false);
  assert.equal(await access(origin, key, { ...config, TEST_VARIANT_ID: '68064017416433' }), false);
  const item = 'gid://shopify/ProductVariant/' + config.TEST_VARIANT_ID;
  assert.equal(await createCheckout(lines, shopify((_, nodes) => {
    assert.ok(nodes.every(n => n.merchandise.id === item));
  }), item), url);
});
