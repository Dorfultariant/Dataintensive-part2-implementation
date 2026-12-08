import { config } from "../utils/config";
import { AppError } from "../utils/errors";

import db_tickets from "../database/helpers/tickets";
import { profileUpdateBody, reserveTicketsBody } from "../controllers/types";
import {
  UserModel,
  PaymentModel,
  EventModel,
  TicketType,
  TicketModel,
  TicketStatus,
  TicketCountsDto,
  TicketCountsPerPayment,
} from "../database/models";

// service used for creating reserved tickets
export async function createTickets(
  userId: string,
  body: reserveTicketsBody,
  event: EventModel,
  payment: PaymentModel,
  cancelAt: Date,
) {
  const expiresAt: Date = new Date(
    event.eventDate.getTime() + 24 * 60 * 60 * 1000,
  ); // tickets expire 24 hours after the event date
  await db_tickets.generateReservedTicketsForPayment(
    event.eventId,
    body.normalCount,
    body.vipCount,
    event.maxNormalTickets,
    event.maxVipTickets,
    userId,
    payment.paymentId,
    expiresAt,
    cancelAt
  ); // generates reserved tickets for pending payment (reserved tickets cancel after 10 mins)
}

// finds tickets by payment_id and returns them
export async function getTicketsByPaymentId(
  paymentId: string,
): Promise<TicketModel[]> {
  const tickets: TicketModel[] | null =
    await db_tickets.getTicketsByPaymentId(paymentId);
  if (!tickets) { // throws error, if no tickets were found
    throw new AppError("Tickets were not found", 404);
  }
  return tickets;
}

// finds sold ticket counts per payments and returns them as list of objects
export async function getTicketCountsByPaymentIds(paymentIds: string[]): Promise<TicketCountsPerPayment[]> {
  const counts: TicketCountsPerPayment[] = await db_tickets.getTicketCountsForPayments(paymentIds);
  if (counts.length === 0) { // throws error, if no tickets were found
    throw new AppError("No tickets were found", 404)
  };
  return counts;
}

// updates ticket wih new status and returns the updated ticket
export async function updateTicketStatus(
  ticketId: string,
  status: TicketStatus,
  requestTime: number,
): Promise<TicketModel> {
  const ticket: TicketModel | null = await db_tickets.getTicketById(ticketId);
  if (!ticket) { // throws error, if no tickets were found
    throw new AppError("Ticket was not found", 404);
  }
  let updatedTicket: TicketModel | null = await db_tickets.updateTicketStatus(
    ticketId,
    status,
  ); // update ticket status with new
  if (status === TicketStatus.PAID) { // if new status = 'PAID', set purchase time and remove cancels_at time
    updatedTicket = await db_tickets.updateTicketPurchaseTime(
      ticketId,
      new Date(requestTime),
    );
    updatedTicket = await db_tickets.updateTicketCancelsAt(ticketId, null);
  }
  if (!updatedTicket) { // throws erro, if no updated ticket returned
    throw new AppError("Failed to update ticket status", 500);
  }
  return updatedTicket;
}
