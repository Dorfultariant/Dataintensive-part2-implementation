import { faker } from "@faker-js/faker";

import type { PaymentModel } from "../../database/models";

import { PaymentEnum } from "../../database/models";

import { uuid } from "../helpers";

export function createCompletedPayment(
  userId: string,
  amount: number,
  eventId: string
): PaymentModel {
  const creationTime = faker.date.recent({
    days: 365,
  });

  const paymentTime = faker.date.soon({
    days: 3,
    refDate: creationTime,
  });

  return {
    paymentId: uuid(),

    amount,

    paymentStatus: PaymentEnum.COMPLETED,

    creationTime,

    paymentTime,

    cancelsAt: null,

    fkUserId: userId,

    fkEventId: eventId
  };
}

export function createPendingPayment(
  userId: string,
  amount: number,
  eventId: string
): PaymentModel {
  const creationTime = faker.date.recent({
    days: 30,
  });

  return {
    paymentId: uuid(),

    amount,

    paymentStatus: PaymentEnum.PENDING,

    creationTime,

    paymentTime: null,

    cancelsAt: faker.date.soon({
      days: 3,
      refDate: creationTime,
    }),

    fkUserId: userId,

    fkEventId: eventId
  };
}
