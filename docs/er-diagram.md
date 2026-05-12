# ER-диаграмма

```mermaid
erDiagram
  QUOTE_REQUESTS ||--o{ QUOTE_REQUEST_WINDOWS : contains

  QUOTE_REQUESTS {
    integer id PK
    text customer_phone
    text contact_method
    text car_brand
    text car_model
    text car_year
    text matched_car_id
    integer is_custom_car
    text install_method
    text package_id
    text package_name
    integer estimated_price_rub
    text status
    text source
    text created_at
  }

  QUOTE_REQUEST_WINDOWS {
    integer id PK
    integer quote_request_id FK
    text window_name
  }
```
