CREATE TABLE IF NOT EXISTS reports(id TEXT PRIMARY KEY,application_id TEXT NOT NULL,category TEXT NOT NULL,payload TEXT,email TEXT,email_hash TEXT NOT NULL,ip_hash TEXT NOT NULL,fingerprint TEXT NOT NULL,idempotency_key TEXT UNIQUE,token_hash TEXT UNIQUE,status TEXT NOT NULL,created_at INTEGER NOT NULL,expires_at INTEGER,verified_at INTEGER,issue_number INTEGER,issue_url TEXT);
CREATE INDEX IF NOT EXISTS idx_ip ON reports(ip_hash,created_at);
CREATE INDEX IF NOT EXISTS idx_email ON reports(email_hash,created_at);
CREATE INDEX IF NOT EXISTS idx_fingerprint ON reports(fingerprint,created_at);
CREATE INDEX IF NOT EXISTS idx_created ON reports(created_at);
