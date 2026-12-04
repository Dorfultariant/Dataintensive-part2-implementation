import { usersDb } from "../db";
import {
  UserModel,
  AuthModel,
  PaymentModel,
  RoleEnum,
  PaymentEnum,
} from "../models";

/* Mappers for translating between typescript models and postgresql tables */
function mapUser(row: Record<string, unknown>): UserModel {
  return {
    userId: String(row.user_id),
    email: String(row.email),
    fullName: String(row.full_name),
    phoneNumber: String(row.phone_number),
    birthday: row.birthday as Date,
    role: row.role as RoleEnum,
    homeRegionId: String(row.home_region_id),
    creationDate: row.creation_date as Date,
  };
}

function mapAuth(row: Record<string, unknown>): AuthModel {
  return {
    authId: String(row.authentication_id),
    passwordHash: String(row.password_hash),
    fkUserId: String(row.fk_user_id),
  };
}

function mapPayment(row: Record<string, unknown>): PaymentModel {
  return {
    paymentId: String(row.payment_id),
    amount: Number(row.amount),
    paymentStatus: row.payment_status as PaymentEnum,
    creationTime: row.creation_time as Date,
    paymentTime: row.payment_time as Date,
    cancelsAt: row.cancels_at as Date,
    fkUserId: String(row.fk_user_id),
    fkEventId: String(row.fk_event_id)
  };
}

export default {
  async getUserById(userId: string): Promise<UserModel | null> {
    const res = await usersDb.query(
      `SELECT * FROM app.user
     WHERE user_id = $1`,
      [userId],
    );

    return res.rows[0] ? mapUser(res.rows[0]) : null;
  },

  async getUserByEmail(email: string): Promise<UserModel | null> {
    const res = await usersDb.query(
      `SELECT * FROM app.user
     WHERE email = $1`,
      [email],
    );

    return res.rows[0] ? mapUser(res.rows[0]) : null;
  },

  async createUser(email: string, homeRegionId: string): Promise<UserModel> {
    const res = await usersDb.query(
      `INSERT INTO app.user (
      email,
      home_region_id
    )
      VALUES ($1,$2)
      RETURNING *`,
      [email, homeRegionId],
    );
    if (!res.rows[0]) {
      throw new Error("Database returned no rows");
    }

    return mapUser(res.rows[0]);
  },

  async updateUser(
    userId: string,
    fullName: string,
    phoneNumber: string,
    birthday: Date,
    role: RoleEnum,
  ): Promise<UserModel> {
    const res = await usersDb.query(
      `UPDATE app.user SET
      full_name = $1,
      phone_number = $2,
      birthday = $3,
      role = $4
      WHERE user_id = $5
      RETURNING *`,
      [fullName, phoneNumber, birthday, role, userId],
    );

    if (!res.rows[0]) {
      throw new Error("Database returned no rows");
    }

    return mapUser(res.rows[0]);
  },

  async getAuthByUserId(userId: string): Promise<AuthModel | null> {
    const res = await usersDb.query(
      `SELECT *
     FROM app.authentication
     WHERE fk_user_id = $1`,
      [userId],
    );

    return res.rows[0] ? mapAuth(res.rows[0]) : null;
  },

  async createAuth(userId: string, passwordHash: string): Promise<AuthModel> {
    const res = await usersDb.query(
      `INSERT INTO app.authentication (
        password_hash,
        fk_user_id
     )
       VALUES ($1,$2)
       RETURNING *`,
      [passwordHash, userId],
    );

    return mapAuth(res.rows[0]);
  },

  async updatePassword(userId: string, passwordHash: string): Promise<void> {
    await usersDb.query(
      `UPDATE app.authentication
        SET password_hash = $1
        WHERE fk_user_id = $2`,
      [passwordHash, userId],
    );
  },

  async getPaymentById(paymentId: string): Promise<PaymentModel | null> {
    const res = await usersDb.query(
      `SELECT *
       FROM app.payment
        WHERE payment_id = $1`,
      [paymentId],
    );

    return res.rows[0] ? mapPayment(res.rows[0]) : null;
  },

  async getCompletePaymentsByUser(userId: string): Promise<PaymentModel[]> {
    const res = await usersDb.query(
      `SELECT *
       FROM app.payment
        WHERE fk_user_id = $1 AND payment_status = $2`,
      [userId, PaymentEnum.COMPLETED],
    );

    return res.rows.map(mapPayment);
  },

  async createPendingPayment(
    amount: number,
    cancelAt: Date,
    userId: string,
    eventId: string
  ): Promise<PaymentModel> {
    const res = await usersDb.query(
      `INSERT INTO app.payment (
      amount,
      cancels_at,
      fk_user_id,
      fk_event_id
    ) VALUES ($1, $2, $3, $4)
    RETURNING *`,
      [amount, cancelAt, userId, eventId],
    );

    return mapPayment(res.rows[0]);
  },

  async updatePaymentStatus(
    paymentId: string,
    status: PaymentEnum,
  ): Promise<PaymentModel | null> {
    const res = await usersDb.query(
      `UPDATE app.payment
      SET payment_status = $1
      WHERE payment_id = $2
      RETURNING *`,
      [PaymentEnum[status], paymentId],
    );
    
    return res.rows[0] ? mapPayment(res.rows[0]) : null;
  },

    async updatePaymentCancelsAt(
    paymentId: string,
    cancelsAt: Date | null,
  ): Promise<PaymentModel | null> {
    const res = await usersDb.query(
      `UPDATE app.payment
      SET cancels_at = $1
      WHERE payment_id = $2
      RETURNING *`,
      [cancelsAt, paymentId],
    );
    
    return res.rows[0] ? mapPayment(res.rows[0]) : null;
  },

  async updatePaymentPayTime(
    paymentId: string,
    paymentTime: Date,
  ): Promise<PaymentModel | null> {
    const res = await usersDb.query(
      `UPDATE app.payment
      SET payment_time = $1
      WHERE payment_id = $2
      RETURNING *`,
      [paymentTime, paymentId],
    );
    
    return res.rows[0] ? mapPayment(res.rows[0]) : null;
  },
};
