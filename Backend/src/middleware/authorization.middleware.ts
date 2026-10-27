import db_user from "../database/helpers/users"
import { AppError } from "../utils/errors";

import type { NextFunction, Request, Response } from "express";
import type { AuthenticatedRequest } from "./auth.middleware";
import { authorizeUserByRole } from "../services/user.service";

// call this middleware after authentication for checking required roles (e.g. authorizeByRole("organizer", "admin"))
export function authorizeByRole(...roles: string[]) {
    return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
        if (!req.authUser?.email || !req.authUser.userId) { // check if the user is authenticated
            return res.status(401).json({ error: "User is not authenticated."})
        }
        try {
            await authorizeUserByRole(req.authUser.userId, roles); // throws error if no access right or something else wrong
            next(); // user is authorized to access the route
        }
        catch (e) {
            next(e); //handle error in errorHandler and discard request
        }
    }  
}