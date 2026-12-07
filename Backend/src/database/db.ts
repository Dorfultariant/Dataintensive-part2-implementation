import { Pool } from "pg";

export const usersDb = new Pool({
  host: process.env.DB_USERS_HOST ?? "localhost",
  port: Number(process.env.DB_USERS_PORT ?? 4117),
  database: process.env.DB_USERS_NAME,
  user: process.env.DB_USERS_USER,
  password: process.env.DB_USERS_PASSWORD,
  max: 20,
  idleTimeoutMillis: 3600 * 1000,
  connectionTimeoutMillis: 3600 * 1000,
});

export const eventsDb = new Pool({
  host: process.env.DB_EVENTS_HOST ?? "localhost",
  port: Number(process.env.DB_EVENTS_PORT ?? 5117),
  database: process.env.DB_EVENTS_NAME,
  user: process.env.DB_EVENTS_USER,
  password: process.env.DB_EVENTS_PASSWORD,
  max: 20,
  idleTimeoutMillis: 3600 * 1000,
  connectionTimeoutMillis: 3600 * 1000,
});

export const ticketsDb = new Pool({
  host: process.env.DB_TICKETS_HOST ?? "localhost",
  port: Number(process.env.DB_TICKETS_PORT ?? 6117),
  database: process.env.DB_TICKETS_NAME,
  user: process.env.DB_TICKETS_USER,
  password: process.env.DB_TICKETS_PASSWORD,
  max: 20,
  idleTimeoutMillis: 3600 * 1000,
  connectionTimeoutMillis: 3600 * 1000,
});

export const eventsReplicateDb = new Pool({
  host: process.env.DB_EVENTS_REPLICATE_HOST ?? "localhost",
  port: Number(process.env.DB_EVENTS_REPLICATE_PORT ?? 7117),
  database: process.env.DB_EVENTS_REPLICATE_NAME,
  user: process.env.DB_EVENTS_REPLICATE_USER,
  password: process.env.DB_EVENTS_REPLICATE_PASSWORD,
  max: 20,
  idleTimeoutMillis: 3600 * 1000,
  connectionTimeoutMillis: 3600 * 1000,
});

export async function closeDatabases() {
  await Promise.all([
    usersDb.end(),
    ticketsDb.end(),
    eventsDb.end(),
    eventsReplicateDb.end(),
  ]);
}
