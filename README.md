# METROCITYCENTRE Reporting Service

Cloudflare Workers + D1 + Turnstile + email verification + GitHub Issues.

**Current state:** Cloudflare Worker and D1 database created. A fail-closed bootstrap Worker exposes health and application configuration; public report submission is disabled (HTTP 503) until credentials, verified sender and end-to-end validation are complete.

Applications: `sc4-icon-studio` → `metrocitycentre/SC4IconStudio`; `metrocitycentre-website` → `metrocitycentre/metrocitycentre.github.io`.

Worker hostname configured: `https://metrocitycentre-reporting-service.donald-blair.workers.dev` (independent HTTP verification pending).

Future domain `api.metrocitycentre.ca` is not yet registered. Full initial source is in the companion archive and must be reviewed, committed and deployed before enabling submissions. Never commit credentials.
