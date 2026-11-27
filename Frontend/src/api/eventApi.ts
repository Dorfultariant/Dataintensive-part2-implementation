import { deleteJSON, postJSON, patchJSON, getJSON } from "@/services/utils";
import type {
  EventModel,
  EventDto,
  CreateEventRequest,
  UpdateEventRequest,
  DeleteEventRequest,
  OrganizerModel,
} from "@/types/models";

export async function fetchAllEvents(): Promise<EventDto[]> {
  return getJSON("/events/all-events");
}

export async function fetchAllOrganizersEvents(
  organizerId: string,
): Promise<EventDto[]> {
  return postJSON("/events/get-organizer-events", { organizerId });
}

export async function fetchEventInfo(id: string): Promise<EventModel> {
  return postJSON("/events/event-info", { id });
}

export async function insertEvent(
  event: CreateEventRequest,
): Promise<EventDto> {
  return postJSON("/events/add-event", event);
}

export async function updateEvent(
  event: UpdateEventRequest,
): Promise<EventDto> {
  console.log("Event via API:", event);
  return patchJSON("/events/update-event", event);
}

export async function deleteEvent(event: DeleteEventRequest): Promise<void> {
  return deleteJSON("/events/delete-event", event);
}

export async function addOrganizer(organizer: OrganizerModel): Promise<null> {
  return postJSON("/events/add-organizer", organizer);
}

export async function deleteOrganizer(
  organizer: OrganizerModel,
): Promise<null> {
  return postJSON("/events/delete-organizer", organizer);
}
