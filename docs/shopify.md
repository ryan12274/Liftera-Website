# Shopify checkout

[Team guides](README.md) · [Launch checklist](preorders.md) · [Environment settings](environments.md)

## From cart to confirmation

1. The [cart](../assets/js/cart.js) keeps sizes and quantities in session storage. [Cart data](../assets/js/cart-data.js) defines the available lengths, price, flat shipping charge and policy version.
2. The [checkout endpoint](../functions/api/shopify-checkout.js) validates the cart and sends Shopify one shared merchandise ID. Each line carries its own size and length for packing. The two choices share inventory. A browser limit of 20 does not enforce store inventory.
3. The endpoint checks that Shopify returned the requested quantities, attributes and a permitted checkout address. The [checkout popup](../assets/js/checkout-popup.js) opens Shopify Checkout Kit when available and otherwise navigates to Shopify.
4. A completed popup clears the cart and returns the buyer to [order confirmation](../checkout-return.html). The return page is a courtesy message. Use the paid order in Shopify for fulfillment.

## Preview and release

Public checkout stays closed. Private preview trials require a separate test variant, a temporary authorization key and an expiration time. Keep credentials and trial links out of the repository. Test cancellation, popup completion and the hosted fallback.

The production endpoint requires an approved hostname, the code switch `LAUNCH_REVIEW_COMPLETE` and the Cloudflare setting `SHOPIFY_CHECKOUT_OPEN`. A preview trial cannot open production sales. Keep the VE checkout independent.

## Retired integration

Shopify handles physical checkout. The legacy payment routes and webhook have been removed from this branch. Preserve historical test records separately. The waitlist and reviews have their own databases and do not use an order ledger.
