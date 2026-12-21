# Operations

The live Worker currently runs a fail-closed bootstrap and public reporting is disabled. The full implementation in src/index.ts is committed but has not been deployed or end-to-end tested.

## Required secrets
Set with Cloudflare Workers Secrets (never in GitHub):
- TURNSTILE_SECRET
- GITHUB_TOKEN (fine-grained PAT, Issues write permission for only SC4IconStudio and metrocitycentre.github.io; or replace with a GitHub App implementation)
- RESEND_API_KEY
- EMAIL_FROM (verified sender)
- IP_HASH_SECRET (cryptographically random, 32+ bytes)

Set public TURNSTILE_SITE_KEY and enable REPORTING_ENABLED only after successful validation. Email sender domain must be verified before sending; do not enable reporting without it.

## Checks
Run npm install, npm run check, npm test, then wrangler deploy. Verify health, config, rejection paths, Turnstile, email delivery, verification, and one authorized issue in each repository. Check D1 retention cron. Confirm no private email appears in GitHub issues.

## Known limitations
Current source does not yet implement a complete desktop browser-session Turnstile flow, GitHub App token generation, robust reconciliation of ambiguous GitHub API failures, or an independently verified live end-to-end test. Do not turn on public submissions until resolved.

## Future domain
When metrocitycentre.ca is owned, configure api.metrocitycentre.ca, update PUBLIC_BASE_URL and Turnstile allowed hostnames. No DNS changes have been made.
