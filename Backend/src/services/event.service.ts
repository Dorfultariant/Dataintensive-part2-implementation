import { config } from "../utils/config";
import { AppError } from "../utils/errors";
import db_events, { EventAndLocation } from "../database/helpers/events";
import { EventModel } from "../database/models";
import { profileUpdateBody } from "../controllers/types";

export async function getEventById(eventId: string) {
  const event: EventModel | null = await db_events.getEventById(eventId);
  if (!event) {
    throw new AppError("Event was not found", 404);
  }
  return event;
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

export async function getAllEvents() {
  const events: EventModel[] | null = await db_events.getAllEvents(); 
  if (!events) {
    throw new AppError("No events found", 404);
  }
  return events;
}

export async function getEventAndLocationById(eventId: string): Promise<EventAndLocation> {
  const event: EventAndLocation | null = await db_events.getEventAndLocation(eventId);
  if (!event) {
    throw new AppError("Event was not found", 404);
  }
  return event;
}