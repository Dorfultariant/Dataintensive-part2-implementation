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
    fkUserId: String(row.fk_user_id),
    fkPaymentId: String(row.fk_payment_id),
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
  }
};
