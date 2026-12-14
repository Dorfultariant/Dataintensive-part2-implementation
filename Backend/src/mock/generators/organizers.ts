import { faker } from "@faker-js/faker";

import type {
  OrganizerModel,
  RegionModel,
  UserModel,
} from "../../database/models";

import { RoleEnum } from "../../database/models";

import type { OrganizerSeed } from "../types/seed.types";

import { randomElement, uuid } from "../helpers";

export function createOrganizers(
  amount: number,
  regions: RegionModel[],
): OrganizerSeed[] {
  return Array.from({
    length: amount,
  }).map(() => {
    const region = randomElement(regions);

    const userId = uuid();

    const organizerId = uuid();

    const user: UserModel = {
      userId,

      email: faker.internet.email().toString().toLowerCase(),

      fullName: faker.person.fullName(),

      phoneNumber: faker.phone.number(),

      birthday: faker.date.birthdate({
        min: 21,
        max: 85,
        mode: "age",
      }),

      role: RoleEnum.ORGANIZER,

      homeRegionId: region.regionId,

      creationDate: faker.date.past({
        years: 10,
      }),
    };

    const organizer: OrganizerModel = {
      organizerId,

      organizationName: faker.company.name(),

      companyName: faker.company.name(),

      companyEmail: faker.internet.email(),

      companyContactName: faker.person.fullName(),

      description: faker.company.catchPhrase(),

      joined: faker.date.past({
        years: 10,
      }),

      fkUserId: userId,

      fkRegionId: region.regionId,
    };

    return {
      user,
      organizer,
    };
  });
}
