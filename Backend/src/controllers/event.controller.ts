import { Request, Response, NextFunction } from "express";

/* 
    Controller functions for the event route 
*/


export async function getAllEvents(req: Request, res: Response, next: NextFunction) {
    // TODO:
    // querry all events from the events DB using a service (to be implemented) 
    // return all events
}

export async function getOneEvent(req: Request, res: Response, next: NextFunction) {
    // TODO:
    // querry one event from the events DB using a service (to be implemented) 
    // return the event
}