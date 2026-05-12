PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS quote_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_phone TEXT NOT NULL,
  contact_method TEXT NOT NULL CHECK (contact_method IN ('Телефон', 'WhatsApp', 'Telegram')),
  car_brand TEXT NOT NULL,
  car_model TEXT NOT NULL,
  car_year TEXT NOT NULL,
  matched_car_id TEXT,
  is_custom_car INTEGER NOT NULL DEFAULT 0 CHECK (is_custom_car IN (0, 1)),
  install_method TEXT NOT NULL,
  package_id TEXT NOT NULL DEFAULT 'standard',
  package_name TEXT NOT NULL DEFAULT 'СТАНДАРТ',
  estimated_price_rub INTEGER NOT NULL DEFAULT 3200,
  status TEXT NOT NULL DEFAULT 'new',
  source TEXT NOT NULL DEFAULT 'top-cost-quiz',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS quote_request_windows (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quote_request_id INTEGER NOT NULL REFERENCES quote_requests(id) ON DELETE CASCADE,
  window_name TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_quote_requests_created_at
  ON quote_requests(created_at);

CREATE INDEX IF NOT EXISTS idx_quote_request_windows_request
  ON quote_request_windows(quote_request_id);
