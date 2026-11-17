import { config } from "../utils/config";
import { AppError } from "../utils/errors";

import db_tickets from "../database/helpers/tickets"
import { profileUpdateBody, reserveTicketsBody } from "../controllers/types"
import { UserModel, PaymentModel, EventModel, TicketType, TicketModel, TicketStatus } from "../database/models";


export async function createTickets(
    userId: string, 
    body: reserveTicketsBody,
    event: EventModel,
    payment: PaymentModel, 
    cancelAt: Date
) {
    const expiresAt: Date = new Date(event.eventDate.getTime() + 24 * 60 * 60 * 1000) // tickets expire 24 hours after the event date
    for (let i = 0; i < body.vipCount; i++) {
        await db_tickets.createReservedTicket("VIP" as TicketType, userId, payment.paymentId, event.eventId, expiresAt, cancelAt)
    }
    for (let i = 0; i < body.normalCount; i++) {
        await db_tickets.createReservedTicket("NORMAL" as TicketType, userId, payment.paymentId, event.eventId, expiresAt, cancelAt)
    }
}

export async function getTicketsByPaymentId(
    paymentId: string
): Promise<TicketModel[]> {
    const tickets: TicketModel[] | null = await db_tickets.getTicketsByPaymentId(paymentId);
    if (!tickets) {
        throw new AppError("Tickets were not found", 404);
    }
    return tickets;
}

export async function updateTicketStatus(
    ticketId: string, 
    status: TicketStatus, 
    requestTime: number
): Promise<TicketModel> {
    const ticket: TicketModel | null = await db_tickets.getTicketById(ticketId);
    if (!ticket) {
        throw new AppError("Ticket was not found", 404);
    }
    let updatedTicket: TicketModel | null = await db_tickets.updateTicketStatus(ticketId, status);
    if (status === TicketStatus.PAID) { // set purchase time and remove cancels_at time
        updatedTicket = await db_tickets.updateTicketPurchaseTime(ticketId, new Date(requestTime));
        updatedTicket = await db_tickets.updateTicketCancelsAt(ticketId, null);
    }
    if (!updatedTicket) {
        throw new AppError("Failed to update ticket status", 500);
    }
    return updatedTicket;

}

export async function getTicketCountsAndEventIdByPaymentId(paymentId: string): Promise<{ EventId: string, normalCount: number, vipCount: number }> {
    const tickets: TicketModel[] | null = await db_tickets.getTicketsByPaymentId(paymentId);
    if (!tickets) {
        throw new AppError("Something went wrong!", 500);
    }
    if (tickets.length < 1) {
        throw new AppError("No tickets were found!", 404)
    }
    const normalCount: number = tickets.filter(t => t.ticketType === TicketType.NORMAL).length
    const vipCount: number = tickets.length - normalCount

    return { EventId: tickets[0].fkEventId, normalCount: normalCount, vipCount: vipCount }
}