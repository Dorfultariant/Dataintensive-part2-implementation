import { Request, Response, NextFunction } from "express";
import { profileUpdateBody, profileUpdateResponse } from "./types"
import { AuthenticatedRequest } from "../middleware/auth.middleware"
import { AppError } from "../utils/errors";

import * as UserService from "../services/user.service"

/* 
    Controller functions for the event route 
*/


export async function updateUserProfile(
    req: AuthenticatedRequest, 
    res: Response<profileUpdateResponse>, 
    next: NextFunction) {
    try {
        if (!req.authUser) { throw new AppError("Unauthorized: client must be authenticated", 401)}
        const { userId, email } = req.authUser

        const body: profileUpdateBody = req.body
        if (!body.fullName || !body.birthday || !body.phoneNumber || !body.role) {
            throw new AppError("Invalid profile data", 400)
        }

        const user = await UserService.updateUserProfile(userId, body)

        const resp: profileUpdateResponse = {    
            email: user.email,
            fullName: user.fullName,
            phoneNumber: user.phoneNumber,
            birthday: user.birthday,
            role: user.role
        }

        return res.status(200).json(resp)
    } catch (e: unknown) {
        next(e);
    }
}