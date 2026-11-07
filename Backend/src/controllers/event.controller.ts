import { Request, Response, NextFunction } from "express";
import { EventModel } from "../database/models";
import * as EventService from "../services/event.service";
/* 
    Controller functions for the event route 
*/


export async function getAllEvents(req: Request, res: Response, next: NextFunction) {
    try {
         const events: EventModel[] = await EventService.getAllEvents();
         return res.status(200).json(events);
    } catch (e) {
        next(e);
    }
}

export async function getOneEvent(req: Request, res: Response, next: NextFunction) {
    // TODO:
    // querry one event from the events DB using a service (to be implemented) 
    // return the event
}