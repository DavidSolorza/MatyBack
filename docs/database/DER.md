# Diagrama Entidad-Relación (DER) — MonitoreoMaty

Esquema relacional normalizado (3NF) en PostgreSQL usando minúsculas estrictas, `snake_case`, claves primarias UUIDv4 y restricciones de integridad referencial explícitas.

```mermaid
erDiagram
    users ||--o{ dose_logs : "recorded_by"
    users ||--o{ documents : "uploaded_by"
    medications ||--o{ medication_schedules : "has"
    medications ||--o{ dose_logs : "tracks"
    medication_schedules ||--o{ dose_logs : "triggers"

    users {
        uuid id PK
        varchar name
        varchar email UK
        varchar password_hash
        varchar role "CUIDADORA | ABUELA"
        timestamptz created_at
    }

    medications {
        uuid id PK
        varchar name
        varchar dosage_text
        numeric stock_current
        numeric stock_min_alert
        varchar unit_type
        boolean is_active
        text notes
        timestamptz created_at
        timestamptz updated_at
    }

    medication_schedules {
        uuid id PK
        uuid medication_id FK
        time time_of_day
        numeric dose_quantity
        smallint[] days_of_week
        boolean is_active
        timestamptz created_at
    }

    dose_logs {
        uuid id PK
        uuid medication_id FK
        uuid schedule_id FK
        uuid recorded_by FK
        timestamptz taken_at
        numeric quantity_taken
        varchar status "TAKEN | SKIPPED"
        text notes
        timestamptz created_at
    }

    documents {
        uuid id PK
        varchar title
        varchar category "FORMULA | ORDEN | EXAMEN | OTRO"
        varchar doctor_name
        date issue_date
        varchar file_path
        varchar mime_type
        uuid uploaded_by FK
        timestamptz created_at
    }

    appointments {
        uuid id PK
        varchar type "CITA_MEDICA | RECLAMO_MEDICAMENTO"
        varchar title
        timestamptz scheduled_at
        varchar location
        text notes
        varchar status "PENDING | DONE | CANCELLED"
        timestamptz created_at
    }

    daily_reminders {
        uuid id PK
        varchar title
        text message
        time time_of_day
        date reminder_date
        boolean is_active
        timestamptz created_at
    }
```
