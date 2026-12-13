import { eventsReplicateDb } from "../db";

import type {
  RegionModel,
  LocationModel,
  OrganizerModel,
  EventModel,
} from "../models";

function mapRegion(row: Record<string, unknown>): RegionModel {
  return {
    regionId: String(row.region_id),
    regionCode: String(row.region_code),
  };
}

function mapLocation(row: Record<string, unknown>): LocationModel {
  return {
    locationId: String(row.location_id),
    country: String(row.country),
    city: String(row.city),
    street: String(row.street),
    postalcode: String(row.postalcode),
    fkRegionId: String(row.fk_region_id),
  };
}

function mapOrganizer(row: Record<string, unknown>): OrganizerModel {
  return {
    organizerId: String(row.organizer_id),
    organizationName: String(row.organization_name),
    companyName: String(row.company_name),
    companyEmail: String(row.company_email),
    companyContactName: String(row.company_contact_name),
    description: String(row.description),
    joined: row.joined as Date,
    fkUserId: String(row.fk_user_id),
    fkRegionId: String(row.fk_region_id),
  };
}

function mapEvent(row: Record<string, unknown>): EventModel {
  return {
    eventId: String(row.event_id),
    eventName: String(row.event_name),
    description: String(row.description),
    eventDate: row.event_date as Date,
    publishDate: row.publish_date as Date,
    maxVipTickets: Number(row.max_vip_tickets),
    maxNormalTickets: Number(row.max_normal_tickets),
    vipPrice: Number(row.vip_price),
    normalPrice: Number(row.normal_price),
    fkLocationId: String(row.fk_location_id),
    fkOrganizerId: String(row.fk_organizer_id),
  };
}

export type EventDetails = {
  event: EventModel;
  organizer: OrganizerModel;
  location: LocationModel;
  region: RegionModel;
};

async function getRegionById(regionId: string): Promise<RegionModel | null> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.region WHERE region_id = $1`,
    [regionId],
  );

  return res.rows[0] ? mapRegion(res.rows[0]) : null;
}

async function getRegionByCode(
  regionCode: string,
): Promise<RegionModel | null> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.region WHERE region_code = $1`,
    [regionCode],
  );

  return res.rows[0] ? mapRegion(res.rows[0]) : null;
}

async function getAllRegions(): Promise<RegionModel[]> {
  const res = await eventsReplicateDb.query(`
    SELECT * FROM app.region ORDER BY region_code
    `);

  return res.rows.map(mapRegion);
}

async function createRegion(regionCode: string): Promise<RegionModel> {
  const res = await eventsReplicateDb.query(
    `
    INSERT INTO app.region
    (region_code)
    VALUES ($1)
    RETURNING * `,
    [regionCode],
  );

  if (!res.rows[0]) {
    throw new Error("Database returned no rows");
  }

  return mapRegion(res.rows[0]);
}

async function getLocationById(
  locationId: string,
): Promise<LocationModel | null> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.location WHERE location_id = $1`,
    [locationId],
  );

  return res.rows[0] ? mapLocation(res.rows[0]) : null;
}

async function getLocationsByRegion(
  regionId: string,
): Promise<LocationModel[]> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.location
        WHERE fk_region_id = $1
      ORDER BY country, city`,
    [regionId],
  );

  return res.rows.map(mapLocation);
}

async function createLocation(
  country: string,
  city: string,
  street: string,
  postalcode: string,
  regionId: string,
): Promise<LocationModel> {
  const res = await eventsReplicateDb.query(
    `INSERT INTO app.location
         (country,
          city,
          street,
          postalcode,
          fk_region_id)
      VALUES
        ($1,$2,$3,$4,$5)
      RETURNING *`,
    [country, city, street, postalcode, regionId],
  );

  if (!res.rows[0]) {
    throw new Error("Database returned no rows");
  }

  return mapLocation(res.rows[0]);
}

async function updateLocation(
  locationId: string,
  country: string,
  city: string,
  street: string,
  postalcode: string,
): Promise<LocationModel | null> {
  const res = await eventsReplicateDb.query(
    `
    UPDATE app.location
    SET
      country = $2,
      city = $3,
      street = $4,
      postalcode = $5
    WHERE location_id = $1
    RETURNING *
    `,
    [locationId, country, city, street, postalcode],
  );

  return res.rows[0] ? mapLocation(res.rows[0]) : null;
}

async function deleteLocation(locationId: string): Promise<boolean> {
  const res = await eventsReplicateDb.query(
    `
    DELETE FROM app.location
    WHERE location_id = $1
    `,
    [locationId],
  );

  return res.rowCount === 1;
}

async function getOrganizerById(
  organizerId: string,
): Promise<OrganizerModel | null> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.organizer WHERE organizer_id = $1`,
    [organizerId],
  );

  return res.rows[0] ? mapOrganizer(res.rows[0]) : null;
}

async function getOrganizerByUserId(
  userId: string,
): Promise<OrganizerModel | null> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.organizer WHERE user_id = $1`,
    [userId],
  );

  return res.rows[0] ? mapOrganizer(res.rows[0]) : null;
}

async function getOrganizersByRegion(
  regionId: string,
): Promise<OrganizerModel[]> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.organizer
         WHERE fk_region_id = $1
       ORDER BY organization_name`,
    [regionId],
  );

  return res.rows.map(mapOrganizer);
}

async function createOrganizer(
  organizationName: string,
  companyName: string,
  companyEmail: string,
  companyContactName: string,
  description: string,
  userId: string,
  regionId: string,
): Promise<OrganizerModel> {
  const res = await eventsReplicateDb.query(
    `INSERT INTO app.organizer
        (organization_name,
          company_name,
          company_email,
          company_contact_name,
          description,
          joined,
          user_id,
          fk_region_id)
       VALUES
         ($1,$2,$3,$4,$5,NOW(),$6,$7)
       RETURNING *`,
    [
      organizationName,
      companyName,
      companyEmail,
      companyContactName,
      description,
      userId,
      regionId,
    ],
  );

  if (!res.rows[0]) {
    throw new Error("Database returned no rows");
  }

  return mapOrganizer(res.rows[0]);
}

// Returns all organizers defined in the id list
async function getOrganizersByIds(
  organizerIds: string[],
): Promise<OrganizerModel[]> {
  if (organizerIds.length === 0) {
    return [];
  }
  const res = await eventsReplicateDb.query(
    `
    SELECT *
    FROM app.organizer
    WHERE organizer_id = ANY($1::uuid[])
    `,
    [organizerIds],
  );

  return res.rows.map(mapOrganizer);
}

async function getEventsByIds(eventIds: string[]) {
  const res = await eventsReplicateDb.query(
    `
      SELECT * FROM app.event
      WHERE event_id = ANY($1::uuid[])
    `,
    [eventIds],
  );
  return res.rows.map(mapEvent);
}

// Returns all locations defined in the id list
async function getLocationsByIds(
  locationIds: string[],
): Promise<LocationModel[]> {
  if (locationIds.length === 0) {
    return [];
  }

  const res = await eventsReplicateDb.query(
    `
    SELECT *
    FROM app.location
    WHERE location_id = ANY($1::uuid[])
    `,
    [locationIds],
  );

  return res.rows.map(mapLocation);
}

async function getEventById(eventId: string): Promise<EventModel | null> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.event WHERE event_id = $1`,
    [eventId],
  );

  return res.rows[0] ? mapEvent(res.rows[0]) : null;
}

async function getAllAvailableEvents(): Promise<EventModel[]> {
  const res = await eventsReplicateDb.query(`
    SELECT * FROM app.event ORDER BY publish_date DESC`);
  return res.rows.map(mapEvent);
}



async function getEventsByOrganizer(
  organizerId: string,
): Promise<EventModel[]> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.event WHERE fk_organizer_id = $1 ORDER BY event_date`,
    [organizerId],
  );

  return res.rows.map(mapEvent);
}

async function getEventsByLocation(locationId: string): Promise<EventModel[]> {
  const res = await eventsReplicateDb.query(
    `SELECT * FROM app.event
        WHERE fk_location_id = $1
       ORDER BY event_date`,
    [locationId],
  );

  return res.rows.map(mapEvent);
}

async function createEvent(
  eventName: string,
  description: string,
  eventDate: Date,
  publishDate: Date,
  maxVipTickets: number,
  maxNormalTickets: number,
  vipPrice: number,
  normalPrice: number,
  locationId: string,
  organizerId: string,
): Promise<EventModel> {
  const res = await eventsReplicateDb.query(
    `INSERT INTO app.event
      (event_name,
       description,
       event_date,
       publish_date,
       max_vip_tickets,
       max_normal_tickets,
       vip_price,
       normal_price,
       fk_location_id,
       fk_organizer_id)
    VALUES (
      $1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    RETURNING *`,
    [
      eventName,
      description,
      eventDate,
      publishDate,
      maxVipTickets,
      maxNormalTickets,
      vipPrice,
      normalPrice,
      locationId,
      organizerId,
    ],
  );

  if (!res.rows[0]) {
    throw new Error("Database returned no rows");
  }

  return mapEvent(res.rows[0]);
}

async function updateEvent(
  eventId: string,
  eventName: string,
  description: string,
  eventDate: Date,
  publishDate: Date,
  maxVipTickets: number,
  maxNormalTickets: number,
  vipPrice: number,
  normalPrice: number,
  locationId: string,
): Promise<EventModel | null> {
  const res = await eventsReplicateDb.query(
    `
    UPDATE app.event
    SET
      event_name = $2,
      description = $3,
      event_date = $4,
      publish_date = $5,
      max_vip_tickets = $6,
      max_normal_tickets = $7,
      vip_price = $8,
      normal_price = $9,
      fk_location_id = $10
    WHERE event_id = $1
    RETURNING *
    `,
    [
      eventId,
      eventName,
      description,
      eventDate,
      publishDate,
      maxVipTickets,
      maxNormalTickets,
      vipPrice,
      normalPrice,
      locationId,
    ],
  );

  return res.rows[0] ? mapEvent(res.rows[0]) : null;
}

async function deleteEvent(eventId: string): Promise<boolean> {
  const res = await eventsReplicateDb.query(
    `
    DELETE FROM app.event
    WHERE event_id = $1
    `,
    [eventId],
  );

  return res.rowCount === 1;
}

async function getEventDetails(eventId: string): Promise<EventDetails | null> {
  const event = await getEventById(eventId);

  if (!event) {
    return null;
  }

  const organizer = await getOrganizerById(event.fkOrganizerId);

  const location = await getLocationById(event.fkLocationId);

  if (!organizer || !location) {
    return null;
  }

  const region = await getRegionById(location.fkRegionId);

  if (!region) {
    return null;
  }

  return {
    event,
    organizer,
    location,
    region,
  };
}

// We use queryhelpers within query helpers, so slightly different method of defining the helpers.
export default {
  getRegionById,
  getRegionByCode,
  getAllRegions,
  createRegion,
  getLocationById,
  getLocationsByRegion,
  createLocation,
  getOrganizerById,
  getOrganizerByUserId,
  getOrganizersByRegion,
  getOrganizersByIds,
  getLocationsByIds,
  updateLocation,
  deleteLocation,
  createOrganizer,
  getEventById,
  getAllAvailableEvents,
  getEventsByOrganizer,
  getEventsByLocation,
  createEvent,
  updateEvent,
  deleteEvent,
  getEventDetails,
  getEventsByIds,
};
