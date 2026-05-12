PRAGMA foreign_keys = ON;

INSERT INTO quote_requests (
  customer_phone,
  contact_method,
  car_brand,
  car_model,
  car_year,
  matched_car_id,
  is_custom_car,
  install_method,
  package_id,
  package_name,
  estimated_price_rub,
  status,
  source,
  created_at
)
VALUES
  ('+7 937 667-00-17', 'WhatsApp', 'Toyota', 'Camry', '2021', 'toyota-camry', 0, 'Магниты', 'standard', 'СТАНДАРТ', 4800, 'new', 'demo-data', '2026-05-11 10:00:00'),
  ('+7 900 123-45-67', 'Telegram', 'BMW', 'X5', '2020', 'bmw-x5', 0, 'Лента', 'vip-plus', 'VIP+', 4400, 'priced', 'demo-data', '2026-05-11 10:15:00'),
  ('+7 900 555-44-33', 'Телефон', 'Zeekr', '009', '2024', NULL, 1, 'Магниты', 'standard', 'СТАНДАРТ', 3200, 'custom-fit', 'demo-data', '2026-05-11 10:30:00');

INSERT INTO quote_request_windows (quote_request_id, window_name)
VALUES
  (1, 'Два передних'),
  (1, 'Лобовое стекло'),
  (2, 'Два передних'),
  (3, 'Два передних');
