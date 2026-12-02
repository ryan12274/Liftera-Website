# Shopify preparation

[All guides](README.md)

## Current decisions, December 1, 2026

- Shopify **Basic** is the selected plan for website purchases.
- Keep the existing Cloudflare website and its design.
- Build and review the connection on `preview` first.
- VE marketplace transactions remain separate from physical-product purchases.
- Price and shipment timing are **unconfirmed for launch**. On December 1 the owner approved $35 USD and mid-December 2026 as temporary draft values only. The Shopify draft has a $35 variant; do not publish or promise the shipment date until reconfirmed.
- Shipping charge and carrier are undecided. The earlier packed-weight estimate of 3–5 lb is not a measured shipping weight.
- Physical-product sales remain closed.

The Shopify connector was verified on December 1, 2026 for `wvbrfa-cs.myshopify.com` on Basic. Admin: `https://admin.shopify.com/store/wvbrfa-cs`. The website checkout is not connected yet. Drop Chain was created as an unpublished draft: `gid://shopify/Product/15355433976049` (variant `gid://shopify/ProductVariant/67791552905457`). Its handle is `drop-chain`; do not expose it as a purchase link while it is a draft.

## Integration approach

For the initial single-product launch, use ordinary Shopify checkout with full payment upfront and manual fulfillment. The owner accepted this approach on December 1 and requested an estimated shipment date range. Shopify permits selling before stock arrives; its dedicated preorder purchase-option features are a separate, app-based route.

Clearly label the product as a preorder, state the approved shipping range and cancellation terms before purchase, and review the receipt and fulfillment notices. Do not install the pending third-party preorder app for this approach.

Keep the existing Cloudflare website. Verify the actual Shopify product and checkout destinations before adding a purchase link on preview. Do not embed checkout in an iframe or assume the legacy Stripe integration transfers to Shopify.

Do not change the root domain’s Cloudflare nameservers. A branded Shopify subdomain can be considered later if needed.

## Product draft

Prepare one **draft**, unpublished Drop Chain product:

- Title: Drop Chain.
- Vendor: LIFTERA.
- Product type: lifting belt attachment.
- Description: attachment for weighted dips and pull-ups using a compatible lifting belt; attachment only, no belt or plates.
- Media: current prototype photo, with a visible prototype disclosure.
- Compatibility: tested with a lever belt and a standard belt; wider validation continues.
- Testing: prototype tested at 200 lb; this is not a final safe-load rating or certification.
- Temporary draft price: $35 USD. Temporary shipment target: mid-December 2026. Both require final confirmation before publication.
- Shipping weight/dimensions, stock quantity, and shipping rates: pending.
- Status verified as DRAFT, inventory tracking enabled, no stock quantity asserted. Prototype media was attached and its featured image was verified.

Do not publish a $0 product, invent inventory, choose a shipping rate, enable paid preorders, or promise a date just to complete setup. Set a price only after the owner confirms it, then review shipping and tax totals before launch.

## Before enabling real checkout

1. Shopify account access is verified. Reconfirm the selected store before making changes.
2. Keep the existing product in draft while configuring ordinary checkout, full payment, clear preorder disclosures and manual fulfillment. No third-party preorder app is selected.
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

## Setup audit, December 1, 2026

- Store still uses the name **My Store**. Owner should rename it LIFTERA in Shopify settings before launch.
- Current installation list contains Messaging and the Shopify connector; no preorder app is installed.
- Shopify has a General shipping profile with three methods. These were not changed or treated as approved rates. Review zones and charges once an actual package is measured.
- Only a default privacy policy was returned, referring to My Store. Finalize the store name and customer policies before launch.
- The connector does not have permission to verify Shopify Payments account status. Do not interpret this as proof that payments are inactive or attempt to bypass that permission restriction.
- PreOrder Now WOD was evaluated but not installed. The owner accepted the simpler ordinary-checkout approach instead. Its permission request is not an authorization to install it.
- Keep the Cloudflare storefront; initially use a verified Shopify-hosted preorder flow instead of an unsupported Buy Button or checkout iframe.

## December 1 follow-up decisions

- Owner selected regular checkout with full payment upfront and manual fulfillment. Do not install the pending third-party preorder app.
- Use an estimated shipping date range; the final range is not yet confirmed.
- Preorder capacity is undecided. Owner will provide it later. Do not invent stock or enable unlimited preorders.
- Packaging, measured weight, shipping rates, payment readiness, taxes, notices and final policies remain pending.
- Shopify draft product stays unpublished, with its tentative $35 price. No live checkout link is added to the public site.
- VE is a separate educational channel. The owner confirmed its price as **$267.69**, matching the observed VE cart. Do not confuse that with the physical product’s tentative $35 real-money price.

References for the ordinary checkout approach: [selling before stock arrives](https://help.shopify.com/en/manual/inventory-and-locations/setup/selling-when-out-of-stock), [manual fulfillment](https://help.shopify.com/en/manual/checkout-settings/order-processing).
