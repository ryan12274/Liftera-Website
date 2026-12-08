# Shopify preparation

[All guides](README.md)

## Current decisions, December 8, 2026

- Shopify **Basic** is the selected plan for website purchases.
- Keep the existing Cloudflare website and its design.
- Build and review the connection on `preview` first.
- VE marketplace transactions remain separate from physical-product purchases.
- The owner confirmed **$27.99 USD** and **20 total preorders across both sizes** in the completed questionnaire. The owner revised the estimated initial shipment window to January 2027 on December 8. This is a shipment estimate, not a promised delivery date.
- Two sizes are now saved in the unpublished Shopify draft: **Small-Medium, 48 inches overall**, and **Medium-Large, 60 inches overall**. Overall length includes chain and hardware. Both are $27.99; neither has sellable inventory assigned yet.
- Sample packed shipment: **1 lb 5 oz in a 6 x 4 x 3 inch box**. On December 3 the owner said the other size should be similar or lighter. Use this as a provisional quote estimate until both finished packed sizes are measured. This includes packaging; do not enter it as net product weight and add package weight again. Shipping charge, carrier, and pickup schedule remain undecided.
- On December 8 the owner approved using the existing packed-weight and box estimate for shipping quotes and confirmed payments/payouts are not complete. Carrier and customer shipping charge are still undecided.
- Physical-product sales remain closed.

The [December 2 launch decisions](launch-decisions.md) supersede older tentative values in this guide and in the legacy Stripe notes. This document is a preparation record, not authorization to open real payments.

The Shopify connector was verified on December 1, 2026 for `wvbrfa-cs.myshopify.com` on Basic. Admin: `https://admin.shopify.com/store/wvbrfa-cs`. The preview website now has an on-site physical cart and a closed direct-checkout handoff. A paid Shopify checkout has not been tested or opened. Drop Chain was created as an unpublished draft: `gid://shopify/Product/15355433976049` (variant `gid://shopify/ProductVariant/67791552905457`). Its handle is `drop-chain`; do not expose it as a purchase link while it is a draft.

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
- Testing: the owner reports both sizes were tested at 300 lb for a five-minute hold and a full workout. Describe this as a reported test result, not a certified maximum load rating. Instructions are not complete.
- Draft price updated to $27.99 for both sizes. Estimated initial shipment window: mid-December 2026 through late January 2027.
- Sample packed weight and dimensions are recorded above. Carrier, rates, final per-size packed measurements, package tare weight, and item weight configuration remain pending. The owner reconfirmed 20 total across both sizes on December 3, without a fixed split; prepare a shared-cap approach and keep sellable inventory at zero until launch setup is complete.
- Status verified as DRAFT, inventory tracking enabled, no stock quantity asserted. Prototype media was attached and its featured image was verified.

Do not publish a $0 product, invent inventory, choose a shipping rate, enable paid preorders, or promise a date just to complete setup. Set a price only after the owner confirms it, then review shipping and tax totals before launch.

## Before enabling real checkout

1. Shopify account access is verified. Reconfirm the selected store before making changes.
2. Keep the existing product in draft while configuring ordinary checkout, full payment, clear preorder disclosures and manual fulfillment. No third-party preorder app is selected.
3. Use the confirmed price and the December 2 estimated shipment range. Confirm the weekly dispatch day and cutoff before writing a dispatch promise. Allocate the 20 total preorder slots across sizes or implement a shared limit; do not assign 20 to each size.
4. Use the measured package and origin ZIP 55376 to choose carrier/service and the customer charge. Verify the full ship-from and approved return addresses in Shopify. Restrict the launch area to the lower 48 states and Washington, D.C.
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

Historical observations below must be rechecked before launch. December 2 decisions above supersede the older price, packaging, capacity, and shipment assumptions.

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


## Custom sales flow, December 3, 2026

- Keep product discovery, size, quantity and cart on LIFTERA. The side cart is available across pages with the shared site header on Preview. It uses session storage and contains no customer details.
- `cart-data.js` contains the two verified Shopify draft variant IDs and $27.99 display prices. The browser and endpoint validate IDs and quantities. Recheck Shopify prices before launch. Shopify is authoritative for final prices, availability, tax and shipping.
- `functions/api/shopify-checkout.js` prepares a same-tab direct Shopify cart permalink. It does not use `storefront=true`, route customers to the Shopify product/theme page, collect cards, or require an Admin credential in the browser. [Official cart permalink documentation](https://help.shopify.com/en/manual/checkout-settings/cart-permalink).
- The endpoint is deliberately CLOSED with a code-level `LAUNCH_REVIEW_COMPLETE = false`. The separate `SHOPIFY_CHECKOUT_OPEN` environment switch alone cannot open it. Preview is always closed to paid checkout. Neither the Shopify product nor its inventory/publication has been changed.
- The cart’s 20-item quantity limit is input validation, NOT a shared batch inventory limit. Before launch, either allocate a total of 20 tracked units across sizes with overselling disabled or install and test a suitable shared-stock solution. Never set 20 available for each size. The closed gate must remain until Shopify actually enforces the chosen approach.
- Verify the real checkout after the product is approved for publication: both variants and quantities, price, checkout logo, cart edit/back/continue-shopping links, branding, receipt and order notifications. Point supported return/menu links to `https://liftera.shop/`. Basic may limit which checkout links can be customized; do not promise Plus-only changes.
- Final paid checkout must remain closed until shipping zones/rates, payments/payouts, taxes, policy wording, shared capacity and an end-to-end approved test pass. Then request explicit launch approval before changing the code gate or production configuration.
- The old Stripe test UI is removed from the product page. Existing Stripe endpoints, webhook handling, return page and test records are preserved for reconciliation; no live Stripe sales have been enabled.
- The homepage has a brief first-session brand introduction, using LIFTERA wording. It is skipped for reduced motion, direct section links and back/forward navigation; visitors can skip it immediately.
