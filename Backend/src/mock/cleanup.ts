import { usersDb, ticketsDb, eventsDb } from "../database/db";

import { logStep } from "./logger";

export async function resetUsersDatabase(): Promise<void> {
  logStep("Resetting users database...");

  await usersDb.query(`
    TRUNCATE TABLE
      app.payment,
      app.authentication,
      app.user
    RESTART IDENTITY
    CASCADE
  `);
}

export async function resetTicketsDatabase(): Promise<void> {
  logStep("Resetting tickets database...");

  await ticketsDb.query(`
    TRUNCATE TABLE
      app.ticket
    RESTART IDENTITY
    CASCADE
  `);
}

export async function resetEventsDatabase(): Promise<void> {
  logStep("Resetting events database...");

  await eventsDb.query(`
    TRUNCATE TABLE
      app.event,
      app.organizer,
      app.location,
      app.region
    RESTART IDENTITY
    CASCADE
  `);
}

export async function resetDatabases(): Promise<void> {
  /*
    Order matters.

    Ticket references:
      events
      users
      payments

    Therefore clear tickets first.
  */

  await resetTicketsDatabase();

  await resetEventsDatabase();

  await resetUsersDatabase();
}
