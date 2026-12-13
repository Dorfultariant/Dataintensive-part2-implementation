import { faker } from "@faker-js/faker";

import type {
  EventModel,
  PaymentModel,
  TicketModel,
  UserModel,
} from "../../database/models";

import { TicketStatus, TicketType } from "../../database/models";

import { randomElement, randomInt, uuid } from "../helpers";

import type { TicketSeedResult } from "../types/seed.types";

import { createCompletedPayment } from "./payments";

export function createTickets(
  events: EventModel[],
  users: UserModel[],
): TicketSeedResult {
  const tickets: TicketModel[] = [];

  const payments: PaymentModel[] = [];

  for (const event of events) {
    /*
      Realistically:
      many events never sell out completely.

      VIP:
      50-95%

      NORMAL:
      10-95%
    */

    const vipSold = Math.floor(
      event.maxVipTickets *
        faker.number.float({
          min: 0.5,
          max: 0.95,
          fractionDigits: 2,
        }),
    );

    const normalSold = Math.floor(
      event.maxNormalTickets *
        faker.number.float({
          min: 0.1,
          max: 0.9,
          fractionDigits: 2,
        }),
    );

    createVipTickets(vipSold, event, users, tickets, payments);

    createNormalTickets(normalSold, event, users, tickets, payments);
  }

  return {
    tickets,
    payments,
  };
}

function createVipTickets(
  count: number,
  event: EventModel,
  users: UserModel[],
  tickets: TicketModel[],
  payments: PaymentModel[],
): void {
  for (let i = 0; i < count; i++) {
    const user = randomElement(users);

    const payment = createCompletedPayment(user.userId, event.vipPrice, event.eventId);

    payments.push(payment);

    const purchaseTime = payment.paymentTime;

    tickets.push({
      ticketId: uuid(),

      ticketType: TicketType.VIP,

      ticketStatus: TicketStatus.PAID,

      reserveTime: faker.date.recent({
        days: 365,
      }),

      purchaseTime,

      expiresAt: null,

      cancelsAt: null,

      fkUserId: user.userId,

      fkPaymentId: payment.paymentId,

      fkEventId: event.eventId,
    });
  }
}

function createNormalTickets(
  count: number,
  event: EventModel,
  users: UserModel[],
  tickets: TicketModel[],
  payments: PaymentModel[],
): void {
  for (let i = 0; i < count; i++) {
    const user = randomElement(users);

    const payment = createCompletedPayment(user.userId, event.normalPrice, event.eventId);

    payments.push(payment);

    const purchaseTime = payment.paymentTime;

    tickets.push({
      ticketId: uuid(),

      ticketType: TicketType.NORMAL,

      ticketStatus: TicketStatus.PAID,

      reserveTime: faker.date.recent({
        days: 365,
      }),

      purchaseTime,

      expiresAt: null,

      cancelsAt: null,

      fkUserId: user.userId,

      fkPaymentId: payment.paymentId,

      fkEventId: event.eventId,
    });
  }
}
