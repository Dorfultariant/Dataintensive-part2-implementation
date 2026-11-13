import { faker } from "@faker-js/faker";

import type { LocationModel, RegionModel } from "../../database/models";

import { randomElement, uuid } from "../helpers";

export function createLocations(
  amount: number,
  regions: RegionModel[],
): LocationModel[] {
  return Array.from({
    length: amount,
  }).map(() => {
    const region = randomElement(regions);

    return {
      locationId: uuid(),

      country: faker.location.country(),

      city: faker.location.city(),

      street: faker.location.streetAddress(),

      postalcode: faker.location.zipCode(),

      fkRegionId: region.regionId,
    };
  });
}
