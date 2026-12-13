import { PoolClient } from "pg";

import { ticketsDb } from "../../database/db";

import type { TicketModel } from "../../database/models";

import { chunkArray } from "../helpers";

import { SeedConfig } from "../constants";

async function insertTicketsChunk(
  client: PoolClient,
  tickets: TicketModel[],
): Promise<void> {
  const values: unknown[] = [];

  const placeholders = tickets.map((ticket, index) => {
    const base = index * 10;

    values.push(
      ticket.ticketId,
      ticket.ticketType,
      ticket.ticketStatus,
      ticket.reserveTime,
      ticket.purchaseTime,
      ticket.expiresAt,
      ticket.cancelsAt,
      ticket.fkUserId,
      ticket.fkEventId,
      ticket.fkPaymentId,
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
          $${base + 10}
        )`;
  });

  await client.query(
    `
    INSERT INTO app.ticket (
      ticket_id,
      ticket_type,
      ticket_status,
      reserve_time,
      purchase_time,
      expires_at,
      cancels_at,
      fk_user_id,
      fk_event_id,
      fk_payment_id
    )
    VALUES ${placeholders.join(",")}
    `,
    values,
  );
}

export async function insertTickets(tickets: TicketModel[]): Promise<void> {
  const client = await ticketsDb.connect();

  try {
    await client.query("BEGIN");

    const chunks = chunkArray(tickets, SeedConfig.insertChunkSize);

    for (const chunk of chunks) {
      await insertTicketsChunk(client, chunk);
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    throw error;
  } finally {
    client.release();
  }
}
