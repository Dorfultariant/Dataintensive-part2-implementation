import { Request, Response, NextFunction } from "express";
import { EventDto } from "../database/models";
import * as EventService from "../services/event.service";
import { AuthenticatedRequest } from "../middleware/auth.middleware";
import { AppError } from "../utils/errors";
/* 
    Controller functions for the event route 
*/

export async function getAllEvents(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const events: EventDto[] = await EventService.getAllEvents();
    return res.status(200).json(events);
  } catch (e) {
    next(e);
  }
}

export async function getOneEvent(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // TODO:
  // querry one event from the events DB using a service (to be implemented)
  // return the event
}

export async function getOrganizerEvents(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.authUser?.organizerId) {
      throw new AppError("Unauthorized: client must be authenticated", 401);
    }
    const events: EventDto[] = await EventService.getEventsByOrganizerId(
      req.authUser.organizerId,
    );
    return res.status(200).json(events);
  } catch (e) {
    next(e);
  }
}
