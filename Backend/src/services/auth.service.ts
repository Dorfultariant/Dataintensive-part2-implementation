import { config } from "../utils/config";
import { AppError } from "../utils/errors";
import argon2 from "argon2";

import db_user from "../database/helpers/users"
import db_events from "../database/helpers/events"
import { UserModel } from "../database/models";

// export async function registerPassword(email: string, password: string) {
//   const normalizedEmail = email.trim().toLowerCase();
//   if (!(normalizedEmail.length > 0)) {
//     throw new AppError("Email is too short, provide valid email.", 400);
//   }
//   const user = await db.getUserByEmail(normalizedEmail);
//
//   if (user) {
//     throw new AppError("Account already exists. Use login instead.", 409);
//   }
//
//   const passwordHash = await argon2.hash(password);
//   return await db.createUserWithPassword(normalizedEmail, passwordHash);
// }
//

export async function loginPassword(email: string, password: string): Promise<UserModel> {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await db_user.getUserByEmail(normalizedEmail);

  // If the user does not exist, lets just create it
  if (!user) {
    const passwordHash = await argon2.hash(password);
    const region = await db_events.getRegionByCode(config.regionCode); //get region ID
    if (!region) { throw new AppError(`Region with code ${config.regionCode} not found.`, 500); }
    
    const newUser = await db_user.createUser(normalizedEmail, region.regionId);
    const auth = await db_user.createAuth(newUser.userId, passwordHash); // create auth for new user
    return newUser;
  }

  // If user exists but has no auth record throw error
  const auth = await db_user.getAuthByUserId(user.userId);
  if (!auth) { throw new AppError("Authentication record not found for user.", 500); }

  // verify the password
  const verified = await argon2.verify(auth.passwordHash, password);
  if (!verified) { throw new AppError("Invalid email or password.", 401); }

  return user;
}

// Used for the authentication for controller, its not best but should suffice for error logging.
//export async function getUserByEmail(email: string) {
//  const normalizedEmail = email.trim().toLowerCase();
//  return await db.getUserByEmail(normalizedEmail);
//}

