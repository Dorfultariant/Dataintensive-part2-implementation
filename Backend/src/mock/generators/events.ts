import { faker } from "@faker-js/faker";

import type {
  EventModel,
  OrganizerModel,
  LocationModel,
} from "../../database/models";

import { randomElement, randomInt, uuid } from "../helpers";

import { SeedConfig } from "../constants";

export function createEvents(
  amount: number,
  organizers: OrganizerModel[],
  locations: LocationModel[],
): EventModel[] {
  return Array.from({
    length: amount,
  }).map(() => {
    const organizer = randomElement(organizers);

    const location = randomElement(locations);

    const maxVipTickets = randomInt(25, SeedConfig.maxVipTicketsPerEvent);

    const maxNormalTickets = randomInt(
      250,
      SeedConfig.maxNormalTicketsPerEvent,
    );

    const publishDate = faker.date.recent({
      days: 180,
    });

    const eventDate = faker.date.future({
      years: 2,
      refDate: publishDate,
    });

    return {
      eventId: uuid(),

      eventName: `${faker.music.genre()} ${faker.word.noun()} Festival`,

      description: faker.lorem.paragraphs({
        min: 1,
        max: 3,
      }),

      eventDate,

      publishDate,

      maxVipTickets,

      maxNormalTickets,

      vipPrice: randomInt(100, 500),

      normalPrice: randomInt(20, 150),

      fkLocationId: location.locationId,

      fkOrganizerId: organizer.organizerId,
    };
  });
}
