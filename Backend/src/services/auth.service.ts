import { config } from "../utils/config";
import { AppError } from "../utils/errors";
import argon2 from "argon2";

import db_user from "../database/helpers/users";
import db_events from "../database/helpers/events";

// find existing user by email and verify the password, if no existing user, create new and return the user
export async function loginPassword(
  email: string,
  password: string,
): Promise<any> {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await db_user.getUserByEmail(normalizedEmail);
  console.log("User found: ", user);

  // If the user does not exist, lets just create it
  if (user == null) {
    const passwordHash = await argon2.hash(password);
    const region = await db_events.getRegionByCode(config.regionCode); //get region ID
    if (!region) {
      throw new AppError(
        `Region with code ${config.regionCode} not found.`,
        500,
      );
    }

    const newUser = await db_user.createUser(normalizedEmail, region.regionId);
    const auth = await db_user.createAuth(newUser.userId, passwordHash); // create auth for new user
    console.log("New user added", newUser);
    return { user: newUser, hasProfile: false };
  }

  // If user exists but has no auth record throw error
  const auth = await db_user.getAuthByUserId(user.userId);
  if (!auth) {
    throw new AppError("Authentication record not found for user.", 500);
  }

  // Check user profile status
  let hasProfile = true;
  if (!user.birthday || !user.fullName || !user.phoneNumber) {
    hasProfile = false;
  }

  // verify the password
  const verified = await argon2.verify(auth.passwordHash, password);
  if (!verified) {
    throw new AppError("Invalid email or password.", 401);
  }

  return { user, hasProfile };
}

// finds organizer by user_id and returns organizer id, if no organzer found return null
export async function getOrganizerIdByUserId(
  userId: string,
): Promise<string | null> {
  const organizer = await db_events.getOrganizerByUserId(userId);

  if (!organizer) {
    return null;
  }

  return organizer.organizerId;
}

// Used for the authentication for controller, its not best but should suffice for error logging.
//export async function getUserByEmail(email: string) {
//  const normalizedEmail = email.trim().toLowerCase();
//  return await db.getUserByEmail(normalizedEmail);
//}
