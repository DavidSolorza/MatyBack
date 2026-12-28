-- Esquema DDL PostgreSQL - MonitoreoMaty
-- Convenciones: snake_case, UUIDv4, NOT NULL y ON DELETE explícitos
-- Sin autenticación/login: perfiles simples por rol (CUIDADORA | ABUELA)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(120) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('CUIDADORA', 'ABUELA')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_profiles_role UNIQUE (role)
);

CREATE TABLE medications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    dosage_text VARCHAR(100) NOT NULL DEFAULT '',
    stock_current NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (stock_current >= 0),
    stock_min_alert NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (stock_min_alert >= 0),
    unit_type VARCHAR(40) NOT NULL,
    tracking_mode VARCHAR(20) NOT NULL DEFAULT 'DISCRETE' CHECK (tracking_mode IN ('DISCRETE', 'INSULIN_PEN', 'DROP_BOTTLE', 'CONTAINER_ONLY')),
    container_capacity NUMERIC(10, 2) NULL CHECK (container_capacity IS NULL OR container_capacity > 0),
    priming_units NUMERIC(10, 2) NOT NULL DEFAULT 0 CHECK (priming_units >= 0),
    in_use_max_days INTEGER NULL CHECK (in_use_max_days IS NULL OR in_use_max_days > 0),
    opened_at TIMESTAMPTZ NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    notes TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE medication_schedules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medication_id UUID NOT NULL REFERENCES medications(id) ON DELETE CASCADE,
    time_of_day TIME NOT NULL,
    dose_quantity NUMERIC(10, 2) NOT NULL CHECK (dose_quantity > 0),
    days_of_week SMALLINT[] NOT NULL DEFAULT '{1,2,3,4,5,6,7}',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_medication_schedules_medication_id
    ON medication_schedules(medication_id);

CREATE TABLE dose_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medication_id UUID NOT NULL REFERENCES medications(id) ON DELETE RESTRICT,
    schedule_id UUID NULL REFERENCES medication_schedules(id) ON DELETE SET NULL,
    recorded_by_role VARCHAR(20) NOT NULL DEFAULT 'CUIDADORA' CHECK (recorded_by_role IN ('CUIDADORA', 'ABUELA')),
    taken_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    quantity_taken NUMERIC(10, 2) NOT NULL CHECK (quantity_taken >= 0),
    status VARCHAR(20) NOT NULL CHECK (status IN ('TAKEN', 'SKIPPED')),
    notes TEXT NOT NULL DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_dose_logs_medication_id ON dose_logs(medication_id);
CREATE INDEX idx_dose_logs_taken_at ON dose_logs(taken_at);

CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(180) NOT NULL,
    category VARCHAR(30) NOT NULL CHECK (category IN ('FORMULA', 'ORDEN', 'EXAMEN', 'OTRO')),
    doctor_name VARCHAR(150) NOT NULL DEFAULT '',
    issue_date DATE NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    mime_type VARCHAR(50) NOT NULL CHECK (mime_type = 'image/png'),
    uploaded_by_role VARCHAR(20) NOT NULL DEFAULT 'CUIDADORA' CHECK (uploaded_by_role IN ('CUIDADORA')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_documents_category ON documents(category);

CREATE TABLE appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type VARCHAR(30) NOT NULL CHECK (type IN ('CITA_MEDICA', 'RECLAMO_MEDICAMENTO')),
    title VARCHAR(180) NOT NULL,
    scheduled_at TIMESTAMPTZ NOT NULL,
    location VARCHAR(200) NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'DONE', 'CANCELLED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_appointments_scheduled_at ON appointments(scheduled_at);

CREATE TABLE daily_reminders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    time_of_day TIME NOT NULL,
    reminder_date DATE NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_daily_reminders_reminder_date
    ON daily_reminders(reminder_date);

CREATE TABLE evolution_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_role VARCHAR(20) NOT NULL DEFAULT 'CUIDADORA' CHECK (author_role IN ('CUIDADORA')),
    mood VARCHAR(60) NOT NULL DEFAULT '',
    sleep_quality VARCHAR(60) NOT NULL DEFAULT '',
    symptoms TEXT NOT NULL DEFAULT '',
    content TEXT NOT NULL,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_evolution_notes_recorded_at ON evolution_notes(recorded_at);
