import { config } from "../utils/config";
import { AppError } from "../utils/errors";

import db_tickets from "../database/helpers/tickets"
import { profileUpdateBody, reserveTicketsBody } from "../controllers/types"
import { UserModel, PaymentModel, EventModel, TicketType } from "../database/models";


export async function createTickets(userId: string, body: reserveTicketsBody, event: EventModel, payment: PaymentModel, cancelAt: Date) {
    const expiresAt: Date = new Date(event.eventDate.getTime() + 24 * 60 * 60 * 1000) // tickets expire 24 hours after the event date
    for (let i = 0; i < body.vipCount; i++) {
        await db_tickets.createReservedTicket("VIP" as TicketType, userId, payment.paymentId, event.eventId, expiresAt, cancelAt)
    }
    for (let i = 0; i < body.normalCount; i++) {
        await db_tickets.createReservedTicket("NORMAL" as TicketType, userId, payment.paymentId, event.eventId, expiresAt, cancelAt)
    }
}