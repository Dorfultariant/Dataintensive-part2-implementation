import { Request, Response, NextFunction } from "express";
import { profileUpdateBody, profileDataResponse } from "./types"
import { AuthenticatedRequest } from "../middleware/auth.middleware"
import { AppError } from "../utils/errors";

import * as UserService from "../services/user.service"
import { UserModel } from "../database/models";

/* 
    Controller functions for the event route 
*/

function formatProfileDataresponse(user: UserModel): profileDataResponse {
    return {    
        email: user.email,
        fullName: user.fullName,
        phoneNumber: user.phoneNumber,
        birthday: user.birthday,
        role: user.role,
        createdAt: user.creationDate
    }
}


export async function updateUserProfile(
    req: AuthenticatedRequest, 
    res: Response<profileDataResponse>, 
    next: NextFunction
) {
    try {
        if (!req.authUser) { throw new AppError("Unauthorized: client must be authenticated", 401)}
        const { userId, email } = req.authUser

        const body: profileUpdateBody = req.body
        if (!body.fullName || !body.birthday || !body.phoneNumber || !body.role) {
            throw new AppError("Invalid profile data", 400)
        }

        const user = await UserService.updateUserProfile(userId, body)

        const resp: profileDataResponse = formatProfileDataresponse(user)

        return res.status(200).json(resp)
    } catch (e: unknown) {
        next(e);
    }
}

export async function getUserProfile(
    req: AuthenticatedRequest,
    res: Response<profileDataResponse>,
    next: NextFunction
) {
    try {
        if (!req.authUser) { throw new AppError("Unauthorized: client must be authenticated", 401)}
        const { userId, email } = req.authUser

        const user = await UserService.getUserProfile(userId)

        const resp: profileDataResponse = formatProfileDataresponse(user)

        return res.status(200).json(resp)
    } catch (e: unknown) {
        next(e);
    }
}