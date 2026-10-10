import type { NextFunction, Request, Response } from "express";
import type { AuthenticatedRequest } from "./auth.middleware";

// call this middleware after authentication for checking required roles (e.g. authorizeByRole("organizer", "admin"))
export function authorizeByRole(...rolses: string[]) {
    return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
        if (!req.authUser?.email || !req.authUser.userId) { // check if the user is authenticated
            return res.status(401).json({ error: "User is not authenticated."})
        }

        // TODO: fetch the user's role (a database method) and check if it matches the given roles (if not return 403 Forbidden)

        next(); // user is authorized to access the route
    }  
}