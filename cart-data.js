/* Confirmed Shopify draft variants. Prices are display estimates until Shopify checkout.
   The 20-item basket limit is not the shared inventory cap. See docs/shopify.md. */
export const SHOP_DOMAIN = 'wvbrfa-cs.myshopify.com';
export const CART_LIMIT = 20;
export const POLICY_VERSION = '2026-12-21';
export const VARIANTS = Object.freeze([
  { id: '67791552905457', name: 'Small–Medium', length: '48 in overall', priceCents: 2799 },
  { id: '67798868328689', name: 'Medium–Large', length: '60 in overall', priceCents: 2799 }
]);
export const money = cents => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
export const isPreview = hostname => /^(preview|[a-f0-9]{8})\.lifterashop\.pages\.dev$/.test(hostname);
export function validateLines(lines) {
  if (!Array.isArray(lines) || !lines.length || lines.length > VARIANTS.length) throw Error('Choose a size before continuing.');
  const seen = new Set();
  const clean = lines.map(line => {
    if (!line || typeof line !== 'object' || Array.isArray(line) || Object.keys(line).some(k => !['id', 'quantity'].includes(k)) ||
        !VARIANTS.some(v => v.id === line.id) || seen.has(line.id) || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > CART_LIMIT) {
      throw Error('Please check the sizes and quantities in your cart.');
    }
    seen.add(line.id);
    return { id: line.id, quantity: line.quantity };
  });
  if (clean.reduce((total, line) => total + line.quantity, 0) > CART_LIMIT) throw Error('Your cart can contain up to 20 attachments.');
  return clean;
}
export function restoreCart(raw) {
  try { return validateLines(JSON.parse(raw)); } catch { return []; }
}
export function cartSubtotal(lines) {
  return validateLines(lines).reduce((sum, line) => sum + VARIANTS.find(v => v.id === line.id).priceCents * line.quantity, 0);
}
export const SHIPPING_CENTS = 800;
export function totalBeforeTax(lines) {
  return lines.length ? cartSubtotal(lines) + SHIPPING_CENTS : 0;
}
export function validCheckoutUrl(value) {
  try {
    const url = new URL(value);
    return url.origin === 'https://' + SHOP_DOMAIN && (url.pathname.startsWith('/checkouts/') || url.pathname.startsWith('/cart/c/'));
  } catch { return false; }
}
