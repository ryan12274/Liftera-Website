import { isPreview, validateLines, SHOP_DOMAIN, VARIANTS, validCheckoutUrl, POLICY_VERSION } from '../../assets/js/cart-data.js';

// Deliberately closed. Shipping, payments, taxes and a SHARED 20-unit inventory
// limit must be verified in Shopify before changing this in an approved release.
// The environment switch alone cannot open sales; Preview never opens payments.
const LAUNCH_REVIEW_COMPLETE = false;
const closedMessage = 'Preorders are not open yet. Your cart does not place an order or reserve stock. Join launch updates to hear when ordering opens.';
const reply = (status, body, extra = {}) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extra } });
export async function onRequest({ request, env = {} }) {
  const url = new URL(request.url);
  const preview = isPreview(url.hostname);
  const production = ['liftera.shop', 'www.liftera.shop'].includes(url.hostname);
  if (!preview && !production) return reply(403, { message: 'Please use the LIFTERA website.' });
  const open = LAUNCH_REVIEW_COMPLETE && production && env.SHOPIFY_CHECKOUT_OPEN === 'true';
  // Preview uses a separate test item. Never accept a variant ID from the client.
  const test = preview && /^[0-9]{10,18}$/.test(env.TEST_VARIANT_ID || '') &&
    env.TEST_VARIANT_ID !== preorderId.split('/').pop() &&
    /^[a-f0-9]{64}$/.test(env.TEST_CHECKOUT_KEY || '') &&
    Date.now() < Date.parse(env.TEST_CHECKOUT_EXPIRES) &&
    request.headers.get('Authorization') === 'Bearer ' + env.TEST_CHECKOUT_KEY;
  if (request.method === 'GET') return reply(200, { open, test, preview, policyVersion: POLICY_VERSION, message: closedMessage });
  if (request.method !== 'POST') return reply(405, { message: 'Use the cart to continue.' }, { Allow: 'GET, POST' });
  if (request.headers.get('Origin') !== url.origin) return reply(403, { message: 'Please use the LIFTERA website.' });
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return reply(415, { message: 'Invalid checkout request.' });
  if (Number(request.headers.get('Content-Length')) > 2048) return reply(413, { message: 'Request is too large.' });
  let lines;
  try {
    const raw = await request.text();
    if (raw.length > 2048) return reply(413, { message: 'Request is too large.' });
    const input = JSON.parse(raw);
    if (!input || Array.isArray(input) || Object.keys(input).some(k => !['lines', 'acceptedTerms'].includes(k)) || input.acceptedTerms !== POLICY_VERSION) throw Error();
    lines = validateLines(input.lines);
  } catch { return reply(400, { message: 'Review your cart and preorder terms before continuing.' }); }
  if (!open && !test) return reply(409, { open: false, message: closedMessage });
  // Shopify owns actual prices, inventory, shipping, taxes, payment and order records.
  try {
    const checkoutUrl = await createCheckout(lines, fetch, test ? 'gid://shopify/ProductVariant/' + env.TEST_VARIANT_ID : preorderId);
    if (!checkoutUrl) return reply(409, { message: 'Shopify could not confirm every size and quantity. Review your cart or try a smaller quantity.' });
    return reply(200, { checkoutUrl });
  } catch {
    return reply(503, { message: 'Checkout is temporarily unavailable. Please try again.' });
  }
}

// One tracked Shopify item. Distinct line attributes preserve the packing instructions.
const preorderId = 'gid://shopify/ProductVariant/68064017416433';
const query = `mutation Preorder($lines: [CartLineInput!]!) {
  cartCreate(input: {lines: $lines}) {
    userErrors { message }
    warnings { code }
    cart {
      checkoutUrl
      lines(first: 3) {
        nodes { quantity attributes { key value } merchandise { ... on ProductVariant { id } } }
      }
    }
  }
}`;

export async function createCheckout(input, send = fetch, itemId = preorderId) {
  const lines = validateLines(input).map(({ id, quantity }) => {
    const size = VARIANTS.find(v => v.id === id);
    return { merchandiseId: itemId, quantity, attributes: [
      { key: 'Size', value: size.name }, { key: 'Length', value: size.length }
    ] };
  });
  const response = await send('https://' + SHOP_DOMAIN + '/api/2026-10/graphql.json', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { lines } }), signal: AbortSignal.timeout(6000)
  });
  if (!response.ok) throw Error('Shopify unavailable');
  const result = await response.json();
  if (result.errors?.length) throw Error('Cart request failed');
  const { cart, warnings, userErrors } = result.data.cartCreate;
  if (warnings.length || userErrors.length || !cart) return null;
  // Shopify can reduce quantities or drop a line when inventory changes.
  const actual = cart.lines.nodes;
  if (actual.length !== lines.length || !lines.every(line => actual.some(item =>
    item.merchandise.id === itemId && item.quantity === line.quantity &&
    line.attributes.every(a => item.attributes.some(b => b.key === a.key && b.value === a.value))
  ))) return null;
  if (!validCheckoutUrl(cart.checkoutUrl)) throw Error('Unexpected checkout URL');
  return cart.checkoutUrl;
}
