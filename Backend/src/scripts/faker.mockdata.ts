import { faker } from "@faker-js/faker";

import { closeDatabases } from "../database/db";

import { SeedConfig } from "../mock/constants";

import { createRegions } from "../mock/generators/regions";

import { createAttendees } from "../mock/generators/users";

import { createOrganizers } from "../mock/generators/organizers";

import { createLocations } from "../mock/generators/locations";

import { createEvents } from "../mock/generators/events";

import { createTickets } from "../mock/generators/tickets";

import { insertUsers, insertPayments } from "../mock/inserters/users";

import {
  insertRegions,
  insertLocations,
  insertOrganizers,
  insertEvents,
} from "../mock/inserters/events";

import { insertTickets } from "../mock/inserters/tickets";

import { resetDatabases } from "../mock/cleanup";

import { logStep, logSection } from "../mock/logger";

async function seed(): Promise<void> {
  faker.seed(SeedConfig.seed);

  logSection("HELLTICKET DATABASE SEED");

  await resetDatabases();

  logStep("Generating regions...");

  const regions = createRegions();

  logStep("Generating attendees...");

  const attendees = createAttendees(SeedConfig.attendees, regions);

  logStep("Generating organizers...");

  const organizerSeeds = createOrganizers(SeedConfig.organizers, regions);

  const organizers = organizerSeeds.map((x) => x.organizer);

  const organizerUsers = organizerSeeds.map((x) => x.user);

  const users = [...attendees, ...organizerUsers];

  logStep("Generating locations...");

  const locations = createLocations(SeedConfig.locations, regions);

  logStep("Generating events...");

  const events = createEvents(SeedConfig.events, organizers, locations);

  logStep("Generating tickets and payments...");

  const { tickets, payments } = createTickets(events, attendees);

  logSection("INSERTING DATA");

  await insertRegions(regions);

  await insertUsers(users);

  await insertOrganizers(organizers);

  await insertLocations(locations);

  await insertEvents(events);

  await insertPayments(payments);

  await insertTickets(tickets);

  logSection("SEED COMPLETED");

  console.log("");

  console.log(`Regions: ${regions.length}`);

  console.log(`Users: ${users.length}`);

  console.log(`Organizers: ${organizers.length}`);

  console.log(`Locations: ${locations.length}`);

  console.log(`Events: ${events.length}`);

  console.log(`Payments: ${payments.length}`);

  console.log(`Tickets: ${tickets.length}`);
}

seed()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDatabases();
  });
