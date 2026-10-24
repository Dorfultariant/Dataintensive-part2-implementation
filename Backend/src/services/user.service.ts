import { config } from "../utils/config";
import { AppError } from "../utils/errors";

import db_user from "../database/helpers/users"
import { profileUpdateBody } from "../controllers/types"


export async function updateUserProfile(userId: string, userData: profileUpdateBody) {

    const user = await db_user.getUserById(userId);
    if (!user) { throw new AppError("User was not found", 500); }

    const updatedUser = await db_user.updateUser(
        userId, 
        userData.fullName, 
        userData.phoneNumber,
        userData.birthday,
        userData.role
    );

    return updatedUser

}