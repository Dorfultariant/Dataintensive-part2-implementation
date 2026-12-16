import { config } from "../utils/config";
import { AppError } from "../utils/errors";
import db_events from "../database/helpers/events";
import type {
  EventModel,
  EventDto,
  OrganizerModel,
  LocationModel,
} from "../database/models";

function toEventDto(
  event: EventModel,
  organizer: OrganizerModel,
  location: LocationModel,
): EventDto {
  return {
    eventId: event.eventId,
    eventName: event.eventName,
    description: event.description,
    eventDate: event.eventDate,
    publishDate: event.publishDate,
    maxVipTickets: event.maxVipTickets,
    availableVipTickets: event.maxVipTickets,
    maxNormalTickets: event.maxNormalTickets,
    availableNormalTickets: event.maxNormalTickets,
    vipPrice: event.vipPrice,
    normalPrice: event.normalPrice,
    address: {
      country: location.country,
      city: location.city,
      street: location.street,
      postalCode: location.postalcode,
    },
    organizerId: organizer.organizerId,
    organizerName: organizer.organizationName,
  };
}

export async function addEventForOrganizer(
  event: EventDto,
  organizerId: string | null,
): Promise<EventDto> {
  if (event.eventName.length === 0 || event.address == null) {
    throw new AppError("Missing required event data", 400);
  }

  if (organizerId == null || organizerId.length === 0) {
    throw new AppError("Must be organizer to add data", 401);
  }

  // The organizerId should be extracted  from the JWT and passed in controller
  const organizer = await db_events.getOrganizerById(organizerId);

  if (!organizer) {
    throw new AppError("Organizer not found", 404);
  }

  const region = await db_events.getRegionByCode(config.regionCode);
  if (!region) {
    throw new AppError(`Region ${config.regionCode} not found`, 500);
  }

  // NOTE: Ideally we would check that no same exact matches exist but not now
  const location = await db_events.createLocation(
    event.address.country.toLowerCase(),
    event.address.city.toLowerCase(),
    event.address.street.toLowerCase(),
    event.address.postalCode,
    region.regionId,
  );

  const createdEvent = await db_events.createEvent(
    event.eventName,
    event.description,
    event.eventDate,
    event.publishDate,
    event.maxVipTickets,
    event.maxNormalTickets,
    event.vipPrice,
    event.normalPrice,
    location.locationId,
    organizer.organizerId,
  );

  return toEventDto(createdEvent, organizer, location);
}

export async function modifyEvent(
  updatedEvent: EventDto,
  organizerId: string,
): Promise<EventDto> {
  const organizer = await db_events.getOrganizerById(organizerId);
  if (!organizer) {
    throw new AppError("Organizer not found", 500);
  }

  const existing = await db_events.getEventById(updatedEvent.eventId);
  if (!existing) {
    throw new AppError("Event not found", 404);
  }

  // NOTE: Again, ideally would check matches
  const location = await db_events.updateLocation(
    existing.fkLocationId,
    updatedEvent.address?.country.toLowerCase(),
    updatedEvent.address?.city.toLowerCase(),
    updatedEvent.address?.street.toLowerCase(),
    updatedEvent.address?.postalCode,
  );

  if (!location) {
    throw new AppError("Location update failed", 500);
  }

  const event = await db_events.updateEvent(
    updatedEvent.eventId,
    updatedEvent.eventName,
    updatedEvent.description,
    updatedEvent.eventDate,
    updatedEvent.publishDate,
    updatedEvent.maxVipTickets,
    updatedEvent.maxNormalTickets,
    updatedEvent.vipPrice,
    updatedEvent.normalPrice,
    location.locationId,
  );

  if (!event) {
    throw new AppError("Event update failed", 500);
  }

  return toEventDto(event, organizer, location);
}

export async function deleteEvent(eventId: string): Promise<any> {
  const existing = await db_events.getEventById(eventId);

  if (!existing) {
    throw new AppError("Event not found", 404);
  }

  const success = await db_events.deleteEvent(eventId);

  if (!success) {
    throw new AppError("Failed to delete event", 500);
  }

  // We either need to check the existence of other events at this location, or leave it as "NULL"
  // await db_events.deleteLocation(existing.fkLocationId);
}
