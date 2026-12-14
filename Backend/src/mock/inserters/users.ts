import { PoolClient } from "pg";

import { usersDb } from "../../database/db";

import type { UserModel, PaymentModel } from "../../database/models";

import { SeedConfig } from "../constants";

import { chunkArray } from "../helpers";

async function bulkInsertUsersChunk(
  client: PoolClient,
  users: UserModel[],
): Promise<void> {
  const values: unknown[] = [];

  const placeholders = users.map((user, index) => {
    const base = index * 8;

    values.push(
      user.userId,
      user.email,
      user.fullName,
      user.phoneNumber,
      user.birthday,
      user.role,
      user.homeRegionId,
      user.creationDate,
    );

    return `
      (
        $${base + 1},
        $${base + 2},
        $${base + 3},
        $${base + 4},
        $${base + 5},
        $${base + 6},
        $${base + 7},
        $${base + 8}
      )`;
  });

  await client.query(
    `
    INSERT INTO app.user (
      user_id,
      email,
      full_name,
      phone_number,
      birthday,
      role,
      home_region_id,
      creation_date
    )
    VALUES ${placeholders.join(",")}
    `,
    values,
  );

  // Create authentication records for the inserted users.
  const authValues: unknown[] = [];
  const authPlaceholders = users.map((user, index) => {
    const base = index * 2;

    authValues.push(SeedConfig.defaultPasswordHash, user.userId);

    return `($${base + 1}, $${base + 2})`;
  });

  await client.query(
    `
        INSERT INTO app.authentication (
            password_hash,
            fk_user_id
        )
        VALUES ${authPlaceholders.join(",")}
        `,
    authValues,
  );
}

export async function insertUsers(users: UserModel[]): Promise<void> {
  const client = await usersDb.connect();

  try {
    await client.query("BEGIN");

    const chunks = chunkArray(users, SeedConfig.insertChunkSize);

    for (const chunk of chunks) {
      await bulkInsertUsersChunk(client, chunk);
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    throw error;
  } finally {
    client.release();
  }
}

async function bulkInsertPaymentsChunk(
  client: PoolClient,
  payments: PaymentModel[],
): Promise<void> {
  const values: unknown[] = [];

  const placeholders = payments.map((payment, index) => {
    const base = index * 8;
    values.push(
      payment.paymentId,
      payment.amount,
      payment.paymentStatus,
      payment.creationTime,
      payment.paymentTime,
      payment.cancelsAt,
      payment.fkUserId,
      payment.fkEventId,
    );

    return `
      (
        $${base + 1},
        $${base + 2},
        $${base + 3},
        $${base + 4},
        $${base + 5},
        $${base + 6},
        $${base + 7},
        $${base + 8}
      )`;
  });

  await client.query(
    `
    INSERT INTO app.payment (
      payment_id,
      amount,
      payment_status,
      creation_time,
      payment_time,
      cancels_at,
      fk_user_id,
      fk_event_id
    )
    VALUES ${placeholders.join(",")}
    `,
    values,
  );
}

export async function insertPayments(payments: PaymentModel[]): Promise<void> {
  const client = await usersDb.connect();

  try {
    await client.query("BEGIN");

    const chunks = chunkArray(payments, SeedConfig.insertChunkSize);

    for (const chunk of chunks) {
      await bulkInsertPaymentsChunk(client, chunk);
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");

    throw error;
  } finally {
    client.release();
  }
}
