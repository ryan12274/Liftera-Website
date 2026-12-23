# LIFTERA

**Drop Chain** adds weight to dips and pull-ups using a lifting belt you already own. This repository contains the storefront and its Cloudflare Pages Functions.

[Live site](https://liftera.shop/) · [Preview](https://preview.lifterashop.pages.dev/) · [Setup guide](how-to-use.html) · [Team guides](docs/README.md)

## Start here

Work on `preview`. Changes to `main` publish to the live site. Both branches deploy from the repository root without a build step.

Use Node.js 24 or newer. No packages need installing.

```sh
npm run validate
```

This checks syntax and local links, then runs tests with fixtures and in-memory databases. It does not submit real orders or contact customers.

## Where to make changes

| Area | Files |
| --- | --- |
| Pages | [Home](index.html), [Drop Chain](drop-chain.html), [Size guide](size-guide.html), [How to use](how-to-use.html) and the other HTML files at the root |
| Design | [Shared styles](assets/css/styles.css), [storefront theme](assets/css/flagship.css) and page styles in `assets/css/` |
| Product and pricing | [Catalog](scripts/catalog.mjs) and [cart data](assets/js/cart-data.js) |
| Browser behavior | `assets/js/` for navigation, cart, forms and interactive guides |
| Photos and video | `media/` |
| Server | [Shopify checkout](functions/api/shopify-checkout.js), [reviews](functions/api/reviews.js) and [waitlist](functions/api/waitlist.js) |
| Operations | `migrations/` for database history, `scripts/` for checks and rendering, `tests/` for automated coverage |

When changing shared product content or navigation, edit the catalog and run [render-catalog.ps1](scripts/render-catalog.ps1) in PowerShell 7. Review and commit the generated HTML with the source change. The static pages are served directly.

## Orders and customer data

Physical checkout uses [Shopify](docs/shopify.md). Public orders are closed. The Virtual Enterprise purchase link is educational and separate from physical sales. The cart does not reserve inventory.

[Waitlist signups](docs/waitlist.md) and [moderated reviews](docs/reviews.md) use separate Cloudflare D1 databases. Keep customer exports and credentials outside this repository.

See [deployment settings](docs/environments.md), the [launch checklist](docs/preorders.md) and [contribution guide](CONTRIBUTING.md) before publishing.
