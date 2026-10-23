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
    purchaseDate: row.purchase_date as Date,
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
  }
};
