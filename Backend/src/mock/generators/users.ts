import { faker } from "@faker-js/faker";

import type { RegionModel, UserModel } from "../../database/models";

import { RoleEnum } from "../../database/models";

import { randomElement, uuid } from "../helpers";

export function createAttendees(
  amount: number,
  regions: RegionModel[],
): UserModel[] {
  return Array.from({
    length: amount,
  }).map(() => ({
    userId: uuid(),

    email: faker.internet.email().toString().toLowerCase(),

    fullName: faker.person.fullName(),

    phoneNumber: faker.phone.number(),

    birthday: faker.date.birthdate({
      min: 18,
      max: 85,
      mode: "age",
    }),

    role: RoleEnum.ATTENDEE,

    homeRegionId: randomElement(regions).regionId,

    creationDate: faker.date.past({
      years: 5,
    }),
  }));
}
