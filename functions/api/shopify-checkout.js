import { isPreview, validateLines, checkoutUrl, POLICY_VERSION } from '../../cart-data.js';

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
  if (request.method === 'GET') return reply(200, { open, preview, policyVersion: POLICY_VERSION, message: closedMessage });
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
  if (!open) return reply(409, { open: false, message: closedMessage });
  // Shopify owns actual prices, inventory, shipping, taxes, payment and order records.
  return reply(200, { checkoutUrl: checkoutUrl(lines) });
}
