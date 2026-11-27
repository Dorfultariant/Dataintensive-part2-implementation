import type { Response, NextFunction } from "express";
import type { EventDto } from "../database/models";
import type { CreateEventRequest } from "./types.ts";
import type { AuthenticatedRequest } from "../middleware/auth.middleware";
import {
  addEventForOrganizer,
  modifyEvent,
  deleteEvent,
} from "../services/organizer.service";

export async function addEvent(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.authUser?.organizerId) {
      return res.status(403).json({
        error: "Organizer account required.",
      });
    }

    const eventPayload: CreateEventRequest = req.body;
    const event: EventDto = eventPayload.event;
    const createdEvent = await addEventForOrganizer(
      event,
      req.authUser?.organizerId,
    );

    return res.status(201).json(createdEvent);
  } catch (e) {
    next(e);
  }
}

export async function updateEvent(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.authUser?.organizerId) {
      return res.status(403).json({
        error: "Organizer account required.",
      });
    }

    const event: EventDto = req.body.event;
    console.log("Incoming data: ", event);
    const updatedEvent = await modifyEvent(event, req.authUser.organizerId);

    return res.status(200).json(event);
  } catch (e) {
    next(e);
  }
}

export async function removeEvent(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.authUser?.organizerId) {
      return res.status(403).json({
        error: "Organizer account required.",
      });
    }

    // TODO: I dont know yet
    // const { eventId } = req.params;
    // if (eventId.length > 1) await deleteEvent(eventId[0]);
    // else await deleteEvent(eventId);
    //
    console.log("some Body: ", req.body);
    const eid = req.body.eventId;
    console.log("Eid: ", eid);
    await deleteEvent(eid);
    return res.status(204).send();
  } catch (e) {
    next(e);
  }
}
