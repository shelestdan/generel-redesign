PRAGMA foreign_keys = ON;

ALTER TABLE quote_requests
  ADD COLUMN client_ip_hash TEXT;

ALTER TABLE quote_requests
  ADD COLUMN user_agent_hash TEXT;

ALTER TABLE quote_requests
  ADD COLUMN spam_score INTEGER NOT NULL DEFAULT 0 CHECK (spam_score BETWEEN 0 AND 100);

ALTER TABLE quote_requests
  ADD COLUMN spam_flags TEXT NOT NULL DEFAULT '[]';

ALTER TABLE quote_requests
  ADD COLUMN honeypot_value TEXT NOT NULL DEFAULT '';

ALTER TABLE quote_requests
  ADD COLUMN accepted_at_ms INTEGER;

CREATE INDEX IF NOT EXISTS idx_quote_requests_client_ip_hash
  ON quote_requests(client_ip_hash);
