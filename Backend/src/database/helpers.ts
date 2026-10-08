// Import the db connections
import { authDb } from "./db";
import { musicDb } from "./db";
import { gigsDb } from "./db";
import type { UserModel, SongModel, AlbumModel, BandModel, GigModel, OrganizerModel, LikedModel, GigBandOrgModel } from "./models";

/* Mappers for each SQL table to Typecript model */
function mapUser(row: Record<string, unknown>): UserModel {
  return {
    userId: row.id as number,
    email: String(row.email),
    passwordHash: String(row.password_hash),
    creationDate: row.creation_date as Date,
  };
}

export default {
  async getUserByEmail(email: string): Promise<UserModel | null> {
    const res = await authDb.query(
      "SELECT * FROM app.user WHERE email = $1",
      [email],
    );

    return res.rows[0] ? mapUser(res.rows[0]) : null;
  },

  async getUserByID(user_id: number): Promise<UserModel | null> {
    const res = await authDb.query(
      "SELECT * FROM app.user WHERE user_id = $1",
      [user_id],
    );

    return res.rows[0] ? mapUser(res.rows[0]) : null;
  },

  async createUserWithPassword(
    email: string,
    passwordHash: string,
  ): Promise<UserModel> {
    const res = await authDb.query(
      `INSERT INTO app.user (email, password_hash)
       VALUES ($1, $2)
       RETURNING *`,
      [email, passwordHash],
    );

    if (!res.rows[0]) {
      throw new Error("Database returned no rows");
    }

    return mapUser(res.rows[0]);
  },

  async updateUserPassword(
    userId: number,
    passwordHash: string,
  ): Promise<void> {
    await authDb.query(
      `UPDATE app.user
       SET password_hash = $1
       WHERE id = $2`,
      [passwordHash, userId],
    );
  },
};

