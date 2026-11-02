import { config } from "../utils/config";
import { AppError } from "../utils/errors";
import db_events from "../database/helpers/events"
import { EventModel } from "../database/models";

export async function getEventById(eventId: string) {
    const event: EventModel | null = await db_events.getEventById(eventId);
    if (!event) { throw new AppError("Event was not found", 404); }
    return event
}