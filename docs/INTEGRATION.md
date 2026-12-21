# Reporting API contract

Base URL: https://metrocitycentre-reporting-service.donald-blair.workers.dev

GET /api/v1/health -> service/version/status/reporting_available
GET /api/v1/config/{application_id} -> public config, categories, Turnstile site key, availability
POST /api/v1/reports -> JSON with application_id, category, title, description, email, turnstile_token; optional version, steps, expected, actual, os, diagnostics; optional Idempotency-Key header. Returns 202 tracking_id pending verification. Returns 503 when disabled.
GET /api/v1/reports/{tracking_id} -> status, issue_number, issue_url (tracking ID must remain private)
GET /api/v1/verify-email?token=... -> confirmation form (GET never creates an issue)
POST /api/v1/verify-email -> form token; creates issue after confirmation, subject to configured credentials.

Supported application_id values: sc4-icon-studio and metrocitycentre-website. Clients must check reporting_available before showing an enabled submit button. Website may use Turnstile inline; desktop app needs an authenticated browser-to-client handoff design before production. Do not embed any API secrets in clients.
