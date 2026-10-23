import { postJSON } from "@/services/utils";
import type { EventModel, OrganizerModel } from "@/types/models";

export async function fetchAllEvents(): Promise<EventModel[]> {
  return postJSON("/event/all-events", {});
}

export async function fetchEventInfo(id: string): Promise<EventModel> {
  return postJSON("/event/event-info", { id });
}

export async function addEvent(event: EventModel): Promise<null> {
  return postJSON("/add-event", event);
}

export async function updateEvent(event: EventModel): Promise<null> {
  return postJSON("/update-event", event);
}

export async function deleteEvent(event: EventModel): Promise<null> {
  return postJSON("/delete-event", event);
}

export async function addOrganizer(organizer: OrganizerModel): Promise<null> {
  return postJSON("/add-organizer", organizer);
}

export async function deleteOrganizer(organizer: OrganizerModel): Promise<null> {
  return postJSON("/delete-organizer", organizer);
}

