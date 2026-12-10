# Drop Chain reviews

Public review form: https://liftera.shop/review
Published reviews: https://liftera.shop/drop-chain#product-reviews

Use the review form link on the existing shipping card and when inviting prototype testers. Ask for an honest review, regardless of rating. Do not offer rewards for positive reviews. Testers select prototype/prelaunch experience and disclose a free sample when applicable. Staff or affiliates should state their relationship in their written review.

## Storage and moderation

Cloudflare Pages project: lifterashop. REVIEWS_DB has separate environment bindings:
- Production: liftera-reviews-production (076a22a6-bcde-46a1-8b41-484db9eddca1)
- Preview: liftera-reviews-preview (4fd8b0f3-1b0b-45a7-b68d-be88764e7f36)

Both contain only the review schema from migrations 0003 and 0004. Existing waitlist and commerce databases are not used by the reviews endpoint. Preview reviews are not moved to production.

Every submission starts pending. No review appears until approved. There is no public admin endpoint. In Cloudflare D1, open the production review database and use Explore Data or Console to inspect pending records. Check for relevance, spam, private information, and disclosure of a free sample or company connection. Do not reject a review for being critical. Ratings are not automatically labeled as verified purchases.

Approve a specific review by setting status to approved and published_at to the current UTC timestamp. The following is an example only; replace the placeholder ID after reviewing that record:

```sql
UPDATE product_reviews
SET status = 'approved',
    published_at = strftime('%Y-%m-%dT%H:%M:%fZ','now')
WHERE id = 'REPLACE_WITH_REVIEW_ID' AND status = 'pending' AND test_mode = 0;
```

To unpublish a review reversibly, set its status to hidden. Do not delete records merely to unpublish them. Public totals and averages include approved reviews only. Handle correction or removal requests through liftera.mn@mystma.org.

## Spam controls and privacy

Same-origin submissions, Cloudflare Turnstile action review, field validation, a hidden honeypot, and daily duplicate detection protect the form. No reviewer email or raw IP is stored. The public response omits moderation and duplicate identifiers. Turnstile is loaded only on the dedicated form after interaction.

## Verification

Automated tests cover pending moderation, approved-only averages, free-sample disclosure, input validation, same-origin enforcement, Turnstile scope, duplicate handling, and independent review storage. A real human submission remains the final check of the live Turnstile flow; do not submit invented testimonials.
