# Environments and deployment

[All guides](README.md)

## Branches

| Branch | Website | Use |
| --- | --- | --- |
| `main` | [liftera.shop](https://liftera.shop/) | Production |
| `preview` | [preview.lifterashop.pages.dev](https://preview.lifterashop.pages.dev/) | Review and testing |

Cloudflare Pages project: **lifterashop**. Cloudflare's environment settings are managed in its dashboard, not in this repository. The project serves the static files at the repository root and the endpoints under `functions/`. There is no application build step.

Do not replace production settings with preview settings, copy preview subscribers into production, or use live payment keys in Preview.

## Environment bindings

| Name | Type | Purpose |
| --- | --- | --- |
| `WAITLIST_DB` | D1 binding | Private signup records |
| `TURNSTILE_SECRET` | Encrypted secret | Server verification for signup and review forms |
| `REVIEWS_DB` | D1 binding | Separate moderated product review storage |
| `SHOPIFY_CHECKOUT_OPEN` | Variable | Future Shopify handoff switch; code gate also required, preview always closed |
| `TEST_VARIANT_ID` | Preview variable | Separate Shopify trial item |
| `TEST_CHECKOUT_KEY` | Preview secret | Temporary private checkout authorization |
| `TEST_CHECKOUT_EXPIRES` | Preview variable | Expiration timestamp for the private trial |

Use separate preview and production databases. See the [Shopify checkout guide](shopify.md) for the launch controls.

## Database schemas

Run migrations only against the intended database:

| File | Target |
| --- | --- |
| [0001_waitlist.sql](../migrations/0001_waitlist.sql) | `WAITLIST_DB` |
| [0002_preorders.sql](../migrations/0002_preorders.sql) | Historical test ledger only. Skip for new deployments. |
| [0003_product_reviews.sql](../migrations/0003_product_reviews.sql) | `REVIEWS_DB` |
| [0004_review_sample_disclosure.sql](../migrations/0004_review_sample_disclosure.sql) | `REVIEWS_DB` |

The waitlist and commerce databases are separate. Do not apply the entire migrations folder indiscriminately to either database. Do not commit database files, customer exports, or secret values.

## Reviewing a release

1. Start from the current remote branch, not a folder of exported files.
2. Run `npm run check` and `npm test`.
3. Review the diff for unintended asset, policy, payment, or environment changes.
4. Check the Cloudflare **lifterashop** deployment result.
5. Test the changed pages on preview, including a phone-sized screen when layout changes.
6. Update `main` only after the owner requests publication.

Review the differences between branches before promotion. Preserve the production domain, media and VE checkout links.

## Local development

Checks require Node.js 24 or newer. No dependency installation is needed.

Use the official [Pages local development guide](https://developers.cloudflare.com/pages/functions/local-development/) for Wrangler and local bindings. Local checks do not read Cloudflare credentials or connect to remote databases. The hosted preview remains the place to verify real service integration with test credentials.
