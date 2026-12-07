/* 
  Due to these different databases containing references to other db table primary keys, ought to use UUID instead of sequence 
  to not collide with each other.
  src: https://www.cybertec-postgresql.com/en/uuid-serial-or-identity-columns-for-postgresql-auto-generated-primary-keys/ 
*/

/* NOTE: THIS IS MOSTLY COPY-PASTE from the events database init.sql but without the publication stuff.
        "SUBSCRIBER"
 */

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE SCHEMA IF NOT EXISTS app AUTHORIZATION hellticket;

/* This db, contains replicated data to each region */
CREATE TABLE IF NOT EXISTS app.region (
    region_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    /* We ought to keep this as text due to upcoming regions (potentially) and 
     enum change later is harder than text comparison */
    region_code TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS app.location (
    location_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    country TEXT NOT NULL,
    city TEXT NOT NULL,
    street TEXT NOT NULL,
    postalcode TEXT NOT NULL,
    fk_region_id UUID NOT NULL REFERENCES app.region(region_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS app.organizer (
    organizer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_name TEXT NOT NULL,
    company_name TEXT NOT NULL,
    company_email TEXT NOT NULL,
    company_contact_name TEXT NOT NULL,
    description TEXT NOT NULL,
    joined DATE DEFAULT CURRENT_DATE,
    /* Not a foreign key, references table in another db */
    user_id UUID NOT NULL,
    fk_region_id UUID REFERENCES app.region(region_id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS app.event (
    event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_name TEXT NOT NULL,
    description TEXT NOT NULL,
    event_date TIMESTAMP NOT NULL,
    publish_date TIMESTAMP DEFAULT NOW(),
    max_vip_tickets INTEGER NOT NULL DEFAULT 0,
    max_normal_tickets INTEGER NOT NULL DEFAULT 0,
    vip_price NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    normal_price NUMERIC(10,2) NOT NULL DEFAULT 0.00,
    fk_location_id UUID NOT NULL REFERENCES app.location(location_id) ON DELETE RESTRICT,
    fk_organizer_id UUID NOT NULL REFERENCES app.organizer(organizer_id) ON DELETE RESTRICT 
);

/* Again, this information is queried a lot, which is why indexing might be benefitial for it */
CREATE INDEX IF NOT EXISTS idx_event_date
    ON app.event(event_date);

CREATE INDEX IF NOT EXISTS idx_event_organizer
    ON app.event(fk_organizer_id);

CREATE INDEX IF NOT EXISTS idx_event_location
    ON app.event(fk_location_id);

/*
  [database]
  Global:
    [G]Events
    [G]Organizer
    [G]Location
    [G]Region
  
  Regional:
    [U]Users
    [U]PaymentTransactionVerifications
    [T]Ticket (tickettype, reservation)
    
    Replicated Data:
      [R]Global
  
  Total:
    4 databases
*/

