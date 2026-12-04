/* 
  Due to these different databases containing references to other db table primary keys, ought to use UUID instead of sequence 
  to not collide with each other.
  src: https://www.cybertec-postgresql.com/en/uuid-serial-or-identity-columns-for-postgresql-auto-generated-primary-keys/ 
  */
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE SCHEMA IF NOT EXISTS app AUTHORIZATION hellticket;

CREATE TYPE app.ticket_type AS ENUM (
    'NORMAL',
    'VIP'
);

CREATE TYPE app.ticket_status AS ENUM (
    'RESERVED',
    'PAID',
    'CANCELLED',
    'EXPIRED'
);

CREATE TABLE IF NOT EXISTS app.ticket (
    ticket_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    ticket_type app.ticket_type NOT NULL DEFAULT 'NORMAL',
    ticket_status app.ticket_status NOT NULL DEFAULT 'RESERVED',
    reserve_time TIMESTAMP DEFAULT NOW(),
    purchase_time TIMESTAMP DEFAULT NULL,
    expires_at TIMESTAMP DEFAULT NULL,
    cancels_at TIMESTAMP DEFAULT NULL,
    /* due to these referencing external dbs, they are not foreign keys */
    fk_user_id UUID NOT NULL,
    fk_event_id UUID NOT NULL,
    fk_payment_id UUID DEFAULT NULL
);

/* Indexing for the tickets for faster querying of the sold / reserved counts,
   we are not storing sold counter for event to keep the distribution easier (in my opinion),
   which is why indexing could be benefitial 
   */
CREATE INDEX IF NOT EXISTS idx_ticket_event
    ON app.ticket(fk_event_id);

CREATE INDEX IF NOT EXISTS idx_ticket_user
    ON app.ticket(fk_user_id);

CREATE INDEX IF NOT EXISTS idx_ticket_status
    ON app.ticket(ticket_status);

