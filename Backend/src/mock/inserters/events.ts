import { PoolClient } from "pg";

import { eventsDb } from "../../database/db";

import type {
  RegionModel,
  LocationModel,
  OrganizerModel,
  EventModel,
} from "../../database/models";

import { SeedConfig } from "../constants";

import { chunkArray } from "../helpers";

export async function insertRegions(regions: RegionModel[]): Promise<void> {
  const client = await eventsDb.connect();

  try {
    await client.query("BEGIN");

    const values: unknown[] = [];

    const placeholders = regions.map((region, index) => {
      const base = index * 2;

      values.push(region.regionId, region.regionCode);

      return `
          (
            $${base + 1},
            $${base + 2}
          )`;
    });

    await client.query(
      `
      INSERT INTO app.region (
        region_id,
        region_code
      )
      VALUES ${placeholders.join(",")}
      `,
      values,
    );

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    throw error;
  } finally {
    client.release();
  }
}

async function insertLocationsChunk(
  client: PoolClient,
  locations: LocationModel[],
): Promise<void> {
  const values: unknown[] = [];

  const placeholders = locations.map((location, index) => {
    const base = index * 6;

    values.push(
      location.locationId,
      location.country,
      location.city,
      location.street,
      location.postalcode,
      location.fkRegionId,
    );

    return `
        (
          $${base + 1},
          $${base + 2},
          $${base + 3},
          $${base + 4},
          $${base + 5},
          $${base + 6}
        )`;
  });

  await client.query(
    `
    INSERT INTO app.location (
      location_id,
      country,
      city,
      street,
      postalcode,
      fk_region_id
    )
    VALUES ${placeholders.join(",")}
    `,
    values,
  );
}

export async function insertLocations(
  locations: LocationModel[],
): Promise<void> {
  const client = await eventsDb.connect();

  try {
    await client.query("BEGIN");

    const chunks = chunkArray(locations, SeedConfig.insertChunkSize);

    for (const chunk of chunks) {
      await insertLocationsChunk(client, chunk);
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    throw error;
  } finally {
    client.release();
  }
}

async function insertOrganizersChunk(
  client: PoolClient,
  organizers: OrganizerModel[],
): Promise<void> {
  const values: unknown[] = [];

  const placeholders = organizers.map((organizer, index) => {
    const base = index * 9;

    values.push(
      organizer.organizerId,
      organizer.organizationName,
      organizer.companyName,
      organizer.companyEmail,
      organizer.companyContactName,
      organizer.description,
      organizer.joined,
      organizer.fkUserId,
      organizer.fkRegionId,
    );

    return `
        (
          $${base + 1},
          $${base + 2},
          $${base + 3},
          $${base + 4},
          $${base + 5},
          $${base + 6},
          $${base + 7},
          $${base + 8},
          $${base + 9}
        )`;
  });

  await client.query(
    `
    INSERT INTO app.organizer (
      organizer_id,
      organization_name,
      company_name,
      company_email,
      company_contact_name,
      description,
      joined,
      user_id,
      fk_region_id
    )
    VALUES ${placeholders.join(",")}
    `,
    values,
  );
}

export async function insertOrganizers(
  organizers: OrganizerModel[],
): Promise<void> {
  const client = await eventsDb.connect();

  try {
    await client.query("BEGIN");

    const chunks = chunkArray(organizers, SeedConfig.insertChunkSize);

    for (const chunk of chunks) {
      await insertOrganizersChunk(client, chunk);
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    throw error;
  } finally {
    client.release();
  }
}

async function insertEventsChunk(
  client: PoolClient,
  events: EventModel[],
): Promise<void> {
  const values: unknown[] = [];

  const placeholders = events.map((event, index) => {
    const base = index * 11;

    values.push(
      event.eventId,
      event.eventName,
      event.description,
      event.eventDate,
      event.publishDate,
      event.maxVipTickets,
      event.maxNormalTickets,
      event.vipPrice,
      event.normalPrice,
      event.fkLocationId,
      event.fkOrganizerId,
    );

    return `
        (
          $${base + 1},
          $${base + 2},
          $${base + 3},
          $${base + 4},
          $${base + 5},
          $${base + 6},
          $${base + 7},
          $${base + 8},
          $${base + 9},
          $${base + 10},
          $${base + 11}
        )`;
  });

  await client.query(
    `
    INSERT INTO app.event (
      event_id,
      event_name,
      description,
      event_timestamp,
      publish_date,
      max_vip_tickets,
      max_normal_tickets,
      vip_price,
      normal_price,
      fk_location_id,
      fk_organizer_id
    )
    VALUES ${placeholders.join(",")}
    `,
    values,
  );
}

export async function insertEvents(events: EventModel[]): Promise<void> {
  const client = await eventsDb.connect();

  try {
    await client.query("BEGIN");

    const chunks = chunkArray(events, SeedConfig.insertChunkSize);

    for (const chunk of chunks) {
      await insertEventsChunk(client, chunk);
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    throw error;
  } finally {
    client.release();
  }
}
