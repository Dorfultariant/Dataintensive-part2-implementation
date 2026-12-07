import { AppError } from "../../utils/errors";
import { ticketsDb } from "../db";
import {
  TicketType,
  TicketStatus,
  TicketModel,
  TicketCountsDto,
  TicketCountsPerPayment,
} from "../models";

function mapTicket(row: Record<string, unknown>): TicketModel {
  return {
    ticketId: String(row.ticket_id),
    ticketType: row.ticket_type as TicketType,
    ticketStatus: row.ticket_status as TicketStatus,
    reserveTime: row.reserve_time as Date,
    purchaseTime: row.purchase_time as Date,
    expiresAt: row.expires_at as Date,
    cancelsAt: row.cancels_at as Date,
    fkUserId: String(row.fk_user_id),
    fkPaymentId: String(row.fk_payment_id),
    fkEventId: String(row.fk_event_id),
  };
}

// Due to the nature of the ticket database, we might require most of the "helpers" at service level
// logic rather than database level logic
export default {
  async getTicketById(ticketId: string): Promise<TicketModel | null> {
    const res = await ticketsDb.query(
      `
      SELECT * FROM app.ticket WHERE ticket_id = $1
      `,
      [ticketId],
    );

    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },

  async createReservedTicket(
    ticketType: TicketType,
    userId: string,
    paymentId: string,
    eventId: string,
    expiresAt: Date,
    cancelsAt: Date,
  ): Promise<TicketModel | null> {
    const res = await ticketsDb.query(
      `
      INSERT INTO app.ticket (
        ticket_type,
        expires_at,
        cancels_at,
        fk_user_id,
        fk_event_id,
        fk_payment_id
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `,
      [ticketType, expiresAt, cancelsAt, userId, eventId, paymentId],
    );
    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },

  async getTicketsByPaymentId(
    paymentId: string,
  ): Promise<TicketModel[] | null> {
    const res = await ticketsDb.query(
      `
      SELECT * FROM app.ticket WHERE fk_payment_id = $1
      `,
      [paymentId],
    );
    return res.rows[0] ? res.rows.map(mapTicket) : null;
  },

  async updateTicketStatus(
    ticketId: string,
    status: TicketStatus,
  ): Promise<TicketModel | null> {
    const res = await ticketsDb.query(
      `
      UPDATE app.ticket
      SET ticket_status = $1
      WHERE ticket_id = $2
      RETURNING *
    `,
      [TicketStatus[status], ticketId],
    );
    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },

  async updateTicketPurchaseTime(
    ticketId: string,
    purchaseTime: Date | null,
  ): Promise<TicketModel | null> {
    const res = await ticketsDb.query(
      `
      UPDATE app.ticket
      SET purchase_time = $1
      WHERE ticket_id = $2
      RETURNING *
    `,
      [purchaseTime, ticketId],
    );
    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },

  async updateTicketCancelsAt(
    ticketId: string,
    cancelsAt: Date | null,
  ): Promise<TicketModel | null> {
    const res = await ticketsDb.query(
      `
      UPDATE app.ticket
      SET cancels_at = $1
      WHERE ticket_id = $2
      RETURNING *
    `,
      [cancelsAt, ticketId],
    );
    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },

  async getTicketCountsForEvents(
    eventIds: string[],
  ): Promise<TicketCountsDto[]> {
    if (eventIds.length === 0) {
      return [];
    }

    const res = await ticketsDb.query(
      `
    SELECT
      fk_event_id,

      COUNT(*) FILTER (
        WHERE ticket_type = 'VIP' AND (ticket_status = 'PAID' OR ticket_status = 'RESERVED')
      ) AS vip_sold,

      COUNT(*) FILTER (
        WHERE ticket_type = 'NORMAL' AND (ticket_status = 'PAID' OR ticket_status = 'RESERVED')
      ) AS normal_sold

    FROM app.ticket
    WHERE fk_event_id = ANY($1::uuid[])
    GROUP BY fk_event_id
    `,
      [eventIds],
    );

    return res.rows.map((row) => ({
      eventId: String(row.fk_event_id),
      vipSold: Number(row.vip_sold),
      normalSold: Number(row.normal_sold),
    }));
  },

  async getTicketCountsForPayments(
    paymentIds: string[],
  ): Promise<TicketCountsPerPayment[]> {
    if (paymentIds.length === 0) {
      return [];
    }

    const res = await ticketsDb.query(
      `
    SELECT
      fk_payment_id,

      COUNT(*) FILTER (
        WHERE ticket_type = 'VIP' AND ticket_status = 'PAID'
      ) AS vip_sold,

      COUNT(*) FILTER (
        WHERE ticket_type = 'NORMAL' AND ticket_status = 'PAID'
      ) AS normal_sold

    FROM app.ticket
    WHERE fk_payment_id = ANY($1::uuid[])
    GROUP BY fk_payment_id
    `,
      [paymentIds],
    );

    return res.rows.map((row) => ({
      paymentId: String(row.fk_payment_id),
      vipSold: Number(row.vip_sold),
      normalSold: Number(row.normal_sold),
    }));
  },

  async generateReservedTicketsForPayment(
    eventId: string,
    normalCount: number,
    vipCount: number,
    maxNormalCount: number,
    maxVipCount: number,
    userId: string,
    paymentId: string,
    expiresAt: Date,
    cancelsAt: Date,
  ) {
    // check that tickets are available and generate them
    const client = await ticketsDb.connect(); // use same connection for transaction
    try {
      await client.query("BEGIN"); //start transaction
      const { rows } = await client.query<{ vip: number; normal: number }>( //lock the event rows for update (prevent race condition) and return sold tickets counts for vip and normal
        `SELECT
          COUNT(*) FILTER (WHERE ticket_type = 'VIP')::int    AS vip,
          COUNT(*) FILTER (WHERE ticket_type = 'NORMAL')::int AS normal
        FROM (
          SELECT ticket_id, ticket_type
          FROM app.ticket
          WHERE fk_event_id = $1
            AND ticket_status IN ('PAID', 'RESERVED')
            AND (expires_at IS NULL OR expires_at > NOW())
            AND (cancels_at IS NULL OR cancels_at > NOW())
          FOR UPDATE
        ) AS active_tickets`,
        [eventId],
      );

      const { vip: vipSold, normal: normalSold } = rows[0];

      if (
        normalSold + normalCount > maxNormalCount ||
        vipSold + vipCount > maxVipCount
      ) {
        // check if tickets available
        throw new AppError("Not enough tickets available", 409); //conflic: not enough tickets available
      }
      for (let i = 0; i < vipCount; i++) {
        // insert normal tickets
        await client.query(
          `
          INSERT INTO app.ticket (
            ticket_type,
            expires_at,
            cancels_at,
            fk_user_id,
            fk_event_id,
            fk_payment_id
          )
          VALUES ($1, $2, $3, $4, $5, $6)
          RETURNING *
        `,
          [
            "VIP" as TicketType,
            expiresAt,
            cancelsAt,
            userId,
            eventId,
            paymentId,
          ],
        );
      }
      for (let i = 0; i < normalCount; i++) {
        // insert vip tickets
        await client.query(
          `
          INSERT INTO app.ticket (
            ticket_type,
            expires_at,
            cancels_at,
            fk_user_id,
            fk_event_id,
            fk_payment_id
          )
          VALUES ($1, $2, $3, $4, $5, $6)
          RETURNING *
        `,
          [
            "NORMAL" as TicketType,
            expiresAt,
            cancelsAt,
            userId,
            eventId,
            paymentId,
          ],
        );
      }
      await client.query("COMMIT"); //commit changes
    } catch (e) {
      await client.query("ROLLBACK"); // discard changes if error happens
      throw e;
    } finally {
      client.release(); // release connection to the pool
    }
  },
};
