# Shopify preparation

[All guides](README.md)

## Current decisions, December 1, 2026

- Shopify **Basic** is the selected plan for website purchases.
- Keep the existing Cloudflare website and its design.
- Build and review the connection on `preview` first.
- VE marketplace transactions remain separate from physical-product purchases.
- Price and shipment timing are **unconfirmed**. The earlier $35 and mid-December ideas are examples, not approved launch terms.
- Shipping charge and carrier are undecided. The earlier packed-weight estimate of 3–5 lb is not a measured shipping weight.
- Physical-product sales remain closed.

The Shopify connector was verified on December 1, 2026 for `wvbrfa-cs.myshopify.com` on Basic. Admin: `https://admin.shopify.com/store/wvbrfa-cs`. The website checkout is not connected yet, and no product ID or purchase URL has been verified.

## Integration approach

Use a preorder-capable Shopify flow, with the existing Cloudflare product page leading into Shopify's supported storefront/checkout. Verify the chosen preorder app and its supported sales channels before implementation. Shopify's preorder purchase options support the Online Store and Custom Storefront channels; the standard Buy Button channel is not a substitute for that setup.

Use Shopify-hosted purchase pages for the initial integration if that is the supported path for the chosen app. Confirm the exact product URL from Shopify before connecting it to preview. Do not embed a checkout in an iframe or assume the legacy Stripe integration transfers to Shopify.

Do not change the root domain's Cloudflare nameservers. A branded Shopify subdomain can be considered later if needed.

## Product draft

Prepare one **draft**, unpublished Drop Chain product:

- Title: Drop Chain.
- Vendor: LIFTERA.
- Product type: lifting belt attachment.
- Description: attachment for weighted dips and pull-ups using a compatible lifting belt; attachment only, no belt or plates.
- Media: current prototype photo, with a visible prototype disclosure.
- Compatibility: tested with a lever belt and a standard belt; wider validation continues.
- Testing: prototype tested at 200 lb; this is not a final safe-load rating or certification.
- Final price, shipment window, shipping weight/dimensions, stock quantity, and shipping rates: pending.

Do not publish a $0 product, invent inventory, choose a shipping rate, enable paid preorders, or promise a date just to complete setup. Set a price only after the owner confirms it, then review shipping and tax totals before launch.

## Before enabling real checkout

1. Shopify account access is verified. Reconfirm the selected store before making changes.
2. Prepare the product as a draft and choose a preorder app that supports the intended customer flow. Review any subscription charge and permissions before installing it.
3. Confirm the final price and a realistic shipment window.
4. Measure an actual packed sample, confirm origin ZIP, packaging, carrier/service, and customer shipping charge. Restrict the launch area to the lower 48 states and Washington, D.C.
5. Complete Shopify payment and payout setup, tax decisions, customer notifications, contact details, and policies. The owner handles banking/identity information.
6. Keep VE educational purchases clearly separate. Confirm how the required VE disclaimer will appear on any Shopify-hosted pages.
7. Test a preorder, declined payment, receipt, cancellation/refund, shipping restrictions, correct totals, and mobile navigation.
8. Connect the verified Shopify flow on preview. Obtain explicit owner approval before publishing to main or opening real payments.

## Existing Stripe preview

The Stripe checkout remains an optional **legacy test** while Shopify is prepared. Its sample price/date and Stripe test records are not real preorder commitments. Existing status and webhook handling is preserved. `TERMS.readyForLive` remains false; do not enable Stripe live sales as part of the Shopify preparation.

Before the Shopify launch, update or retire the Stripe-specific customer copy and document any handling needed for existing records. Keep the waitlist data and review moderation separate from payment-provider migration.

## References

- [Shopify preorder requirements](https://help.shopify.com/en/manual/products/purchase-options/pre-orders/setup)
- [Shopify Buy Button channel](https://help.shopify.com/en/manual/online-sales-channels/buy-button)
