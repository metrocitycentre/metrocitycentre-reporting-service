# Deployment status

- Connected GitHub repository confirmed.
- D1 `metrocitycentre-reporting-db` created and table/indexes applied.
- Bootstrap Worker uploaded through Cloudflare API, workers.dev enabled.
- Bootstrap supports safe health/config endpoints and returns HTTP 503 for reports.
- Full implementation not yet uploaded to GitHub or deployed; see accompanying source archive.
- Live HTTP health check could not be independently verified from execution environment.
- GitHub credentials, verified email sender, and Turnstile keys still required.

This is **not production complete**. Do not treat a successful health response as proof that reports can be submitted.
