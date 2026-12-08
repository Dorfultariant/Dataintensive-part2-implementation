import { config } from "../utils/config";
import { AppError } from "../utils/errors";
import db_events from "../database/helpers/events";
import db_events_replicate from "../database/helpers/replicate_events";
import db_tickets from "../database/helpers/tickets";
import type {
  EventModel,
  EventDto,
  OrganizerModel,
  LocationModel,
} from "../database/models";
import { profileUpdateBody } from "../controllers/types";

export async function getEventById(eventId: string): Promise<EventModel> {
  const event: EventModel | null = await db_events.getEventById(eventId); //
  // TODO:: fetch related information such as address, organizer name and available tickets
  if (!event) {
    throw new AppError("Event was not found", 404);
  }
  return event;
}

export async function getEventsByIds(
  eventIds: string[],
): Promise<EventModel[]> {
  const events: EventModel[] = await db_events.getEventsByIds(eventIds);
  if (events.length === 0) {
    throw new AppError("No events were found!", 404);
  }
  return events;
}

export async function getEventsByOrganizerId(OrganizerId: string): Promise<EventDto[]> {
    const events: EventModel[] =
    await db_events_replicate.getEventsByOrganizer(OrganizerId);
  if (!events.length) {
    throw new AppError("No events found", 404);
  }
  // TODO:: fetch related information such as address, organizer name and available tickets
  // for each event, parse organizername based on fkOrganizerId and fetch purchased tickets based on eventId from db_tickets
  // Due to the split to different databases and our "interesting" architecture choices, fetch all relevant data first and
  // then mangle it
  // then form "EventDto" object list to be returned for frontend
  const organizerIds = [
    ...new Set(events.map((e: EventModel) => e.fkOrganizerId)),
  ];
  const locationIds = [
    ...new Set(events.map((e: EventModel) => e.fkLocationId)),
  ];
  const eventIds = events.map((e: EventModel) => e.eventId);

  const [organizers, locations, ticketCounts] = await Promise.all([
    db_events_replicate.getOrganizersByIds(organizerIds),
    db_events_replicate.getLocationsByIds(locationIds),
    db_tickets.getTicketCountsForEvents(eventIds),
  ]);

  const organizerMap = new Map(organizers.map((o) => [o.organizerId, o]));
  const locationMap = new Map(locations.map((l) => [l.locationId, l]));
  const ticketMap = new Map(ticketCounts.map((t) => [t.eventId, t]));

  // WARNING: Brittle as  burnt paper
  return events.map((event) => {
    const organizer = organizerMap.get(event.fkOrganizerId);
    const location = locationMap.get(event.fkLocationId);
    const counts = ticketMap.get(event.eventId);
    const vipSold = counts?.vipSold ?? 0;
    const normalSold = counts?.normalSold ?? 0;

    return {
      eventId: event.eventId,
      eventName: event.eventName,
      description: event.description,
      eventDate: event.eventDate,
      publishDate: event.publishDate,
      maxVipTickets: event.maxVipTickets,
      maxNormalTickets: event.maxNormalTickets,
      availableVipTickets: event.maxVipTickets - vipSold,
      availableNormalTickets: event.maxNormalTickets - normalSold,
      vipPrice: event.vipPrice,
      normalPrice: event.normalPrice,
      address: {
        street: location.street,
        postalCode: location.postalcode,
        city: location.city,
        country: location.country,
      },
      organizerId: organizer?.organizerId ?? "",
      organizerName: organizer?.organizationName ?? "",
    };
  });
}

export async function createOrganizer(
  userId: string,
  updateData: profileUpdateBody,
) {
  const { user, organizer } = updateData;
  if (!organizer) {
    throw new AppError("Insufficient data for organizer.");
  }
  //get region ID
  const region = await db_events.getRegionByCode(config.regionCode);
  if (!region) {
    throw new AppError("Unable to identify region.");
  }
  const org = await db_events.createOrganizer(
    organizer.organizationName,
    organizer.companyName,
    organizer.companyEmail,
    organizer.companyContactName,
    organizer.description,
    userId,
    region.regionId,
  );

  return org;
}

export async function getAllEvents(): Promise<EventDto[]> {
  const events: EventModel[] =
    await db_events_replicate.getAllAvailableEvents();
  if (!events.length) {
    throw new AppError("No events found", 404);
  }
  // TODO:: fetch related information such as address, organizer name and available tickets
  // for each event, parse organizername based on fkOrganizerId and fetch purchased tickets based on eventId from db_tickets
  // Due to the split to different databases and our "interesting" architecture choices, fetch all relevant data first and
  // then mangle it
  // then form "EventDto" object list to be returned for frontend
  const organizerIds = [
    ...new Set(events.map((e: EventModel) => e.fkOrganizerId)),
  ];
  const locationIds = [
    ...new Set(events.map((e: EventModel) => e.fkLocationId)),
  ];
  const eventIds = events.map((e: EventModel) => e.eventId);

  const [organizers, locations, ticketCounts] = await Promise.all([
    db_events_replicate.getOrganizersByIds(organizerIds),
    db_events_replicate.getLocationsByIds(locationIds),
    db_tickets.getTicketCountsForEvents(eventIds),
  ]);

  const organizerMap = new Map(organizers.map((o) => [o.organizerId, o]));
  const locationMap = new Map(locations.map((l) => [l.locationId, l]));
  const ticketMap = new Map(ticketCounts.map((t) => [t.eventId, t]));

  // WARNING: Brittle as  burnt paper
  return events.map((event) => {
    const organizer = organizerMap.get(event.fkOrganizerId);
    const location = locationMap.get(event.fkLocationId);
    const counts = ticketMap.get(event.eventId);
    const vipSold = counts?.vipSold ?? 0;
    const normalSold = counts?.normalSold ?? 0;

    return {
      eventId: event.eventId,
      eventName: event.eventName,
      description: event.description,
      eventDate: event.eventDate,
      publishDate: event.publishDate,
      maxVipTickets: event.maxVipTickets,
      maxNormalTickets: event.maxNormalTickets,
      availableVipTickets: event.maxVipTickets - vipSold,
      availableNormalTickets: event.maxNormalTickets - normalSold,
      vipPrice: event.vipPrice,
      normalPrice: event.normalPrice,
      address: {
        street: location.street,
        postalCode: location.postalcode,
        city: location.city,
        country: location.country,
      },
      organizerId: organizer?.organizerId ?? "",
      organizerName: organizer?.organizationName ?? "",
    };
  });
}
