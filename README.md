# METROCITYCENTRE Reporting Service

Cloudflare Workers + D1 + Turnstile + transactional email verification + GitHub Issues.

## Infrastructure (21 December 2026)

- Cloudflare zone: `metrocitycentre.com` (active).
- Worker: `metrocitycentre-reporting-service`.
- Custom API hostname: `https://api.metrocitycentre.com` (Cloudflare custom domain created; public DNS/HTTPS validation pending).
- Existing workers.dev hostname: `https://metrocitycentre-reporting-service.donald-blair.workers.dev`.
- D1: `metrocitycentre-reporting-db`.
- Cloudflare Email Sending domain: `notify.metrocitycentre.com` (DNS status `ready`).
- Proposed transactional sender: `METROCITYCENTRE <no-reply@notify.metrocitycentre.com>`. This is **outbound only**; no mailbox or inbound Email Routing rule is required.

## Security and rollout

**Public report submission remains disabled** until the complete implementation is committed, email delivery and Turnstile are tested, GitHub authentication is configured as a secret, and end-to-end validation succeeds. The deployed Worker is currently a fail-closed bootstrap, not a finished reporting system.

Application-to-issue mapping:

- `sc4-icon-studio` → `metrocitycentre/SC4IconStudio`
- `metrocitycentre-website` → `metrocitycentre/metrocitycentre.github.io`

Never commit credentials or enable unauthenticated public issue creation. Email Sending is separate from Cloudflare Email Routing; receiving email is not required for the verification workflow.
