import { config } from "../utils/config";
import { AppError } from "../utils/errors";

import db_user from "../database/helpers/users"
import { profileUpdateBody } from "../controllers/types"
import { UserModel } from "../database/models";


export async function updateUserProfile(userId: string, userData: profileUpdateBody): Promise<UserModel> {

    const user = await db_user.getUserById(userId);
    if (!user) { throw new AppError("User was not found", 404); }

    const updatedUser = await db_user.updateUser(
        userId, 
        userData.fullName, 
        userData.phoneNumber,
        userData.birthday,
        userData.role
    );

    return updatedUser
}

export async function getUserProfile(userId: string): Promise<UserModel> {
    const user = await db_user.getUserById(userId);
    if (!user) { throw new AppError("User was not found", 404); }

    return user
}

export async function authorizeUserByRole(userId: string, roles: string[]) {
    roles = roles.map(r => r.toUpperCase()); //make sure that the roles are in upper case like in the DB
    const user = await db_user.getUserById(userId)
    if (!user) { throw new AppError("User was not found", 404); }
    if (!user.role) { throw new AppError("User has no role", 500); }
    if (!roles.includes(user.role)) { throw new AppError("Forbidden: Unauthorized role", 403); } // test if user role is authorized
}