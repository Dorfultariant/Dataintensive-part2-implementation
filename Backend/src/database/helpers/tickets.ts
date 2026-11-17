import { promiseHooks } from "node:v8";
import { ticketsDb } from "../db";
import {
  TicketType,
  TicketStatus,
  TicketModel
} from "../models";

function mapTicket(
  row: Record<string, unknown>,
): TicketModel {
  return {
    ticketId: String(row.ticket_id),
    ticketType: row.ticket_type as TicketType,
    ticketStatus: row.ticket_status as TicketStatus,
    reserveTime: row.reserve_time as Date,
    purchaseTime: row.purchase_time as Date,
    expiresAt: row.expires_at as Date,
    cancelsAt: row.cancels_at as Date,
    fkUserId: String(row.user_id),
    fkPaymentId: String(row.payment_id),
    fkEventId: String(row.event_id)
  };
}

// Due to the nature of the ticket database, we might require most of the "helpers" at service level 
// logic rather than database level logic
export default {
  async getTicketById(ticketId: string): Promise<TicketModel | null> {
    const res = await ticketsDb.query(`
      SELECT * FROM app.ticket WHERE ticket_id = $1
      `, [ticketId],)
    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },
  
  async createReservedTicket(
    ticketType: TicketType,
    userId: string,
    paymentId: string,
    eventId: string,
    expiresAt: Date,
    cancelsAt: Date
  ): Promise<TicketModel | null> {
    const res = await ticketsDb.query(`
      INSERT INTO app.ticket (
        ticket_type,
        expires_at,
        cancels_at,
        user_id,
        event_id,
        payment_id
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `, [
      ticketType,
      expiresAt,
      cancelsAt,
      userId,
      eventId,
      paymentId
    ]);
    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },

  async getTicketsByPaymentId(paymentId: string): Promise<TicketModel[] | null> {
    const res = await ticketsDb.query(`
      SELECT * FROM app.ticket WHERE payment_id = $1
      `, [paymentId],)
    return res.rows[0] ? res.rows.map(mapTicket) : null;
  },

  async updateTicketStatus(
    ticketId: string,
    status: TicketStatus
  ): Promise<TicketModel | null> {
    const res = await ticketsDb.query(`
      UPDATE app.ticket
      SET ticket_status = $1
      WHERE ticket_id = $2
      RETURNING *
    `, [
      TicketStatus[status],
      ticketId
    ]);
    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },

  async updateTicketPurchaseTime(
    ticketId: string,
    purchaseTime: Date | null
  ): Promise<TicketModel | null> {
    const res = await ticketsDb.query(`
      UPDATE app.ticket
      SET purchase_time = $1
      WHERE ticket_id = $2
      RETURNING *
    `, [
      purchaseTime,
      ticketId
    ]);
    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },

  async updateTicketCancelsAt(
    ticketId: string,
    cancelsAt: Date | null
  ): Promise<TicketModel | null> {
    const res = await ticketsDb.query(`
      UPDATE app.ticket
      SET cancels_at = $1
      WHERE ticket_id = $2
      RETURNING *
    `, [
      cancelsAt,
      ticketId
    ]);
    return res.rows[0] ? mapTicket(res.rows[0]) : null;
  },
};


