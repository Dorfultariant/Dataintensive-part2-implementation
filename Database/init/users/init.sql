/* 
  Due to these different databases containing references to other db table primary keys, ought to use UUID instead of sequence 
  to not collide with each other.
  src: https://www.cybertec-postgresql.com/en/uuid-serial-or-identity-columns-for-postgresql-auto-generated-primary-keys/ 
  */
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE SCHEMA IF NOT EXISTS app AUTHORIZATION hellticket;

/* Enums make it a bit more easier to identify possible values. 
   Though I think it might be harder to change, 
    which is acceptable in this case 
*/
CREATE TYPE app.user_role AS ENUM (
    'ATTENDEE',
    'ORGANIZER',
    'ADMIN'
);

CREATE TYPE app.payment_status AS ENUM (
    'PENDING',
    'COMPLETED',
    'FAILED'
);

CREATE TABLE IF NOT EXISTS app.user (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL UNIQUE,
    full_name TEXT DEFAULT NULL,
    phone_number TEXT DEFAULT NULL,
    birthday DATE DEFAULT NULL,
    role app.user_role NOT NULL DEFAULT 'ATTENDEE',
    home_region_id UUID NOT NULL,
    creation_date TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS app.authentication (
    authentication_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    password_hash TEXT NOT NULL,
    fk_user_id UUID NOT NULL UNIQUE REFERENCES app.user(user_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS app.payment (
    payment_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    amount NUMERIC(10,2) NOT NULL,
    payment_status app.payment_status NOT NULL DEFAULT 'PENDING',
    creation_time TIMESTAMP DEFAULT NOW(),
    payment_time TIMESTAMP DEFAULT NULL,
    cancels_at TIMESTAMP DEFAULT NULL,
    fk_user_id UUID REFERENCES app.user(user_id) ON DELETE SET NULL,
    fk_event_id UUID NOT NULL
);

