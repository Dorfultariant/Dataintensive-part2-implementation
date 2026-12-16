import { config } from "../utils/config";
import { AppError } from "../utils/errors";

import db_user from "../database/helpers/users";
import { UpdateUserForm, reserveTicketsBody } from "../controllers/types";
import {
  UserModel,
  PaymentModel,
  EventModel,
  RoleEnum,
  PaymentEnum,
} from "../database/models";

// updates user found by id and returns the updated user
export async function updateUserProfile(
  userId: string,
  role: string,
  userData: UpdateUserForm,
): Promise<UserModel> {
  const user: UserModel | null = await db_user.getUserById(userId);
  if (user == null) {
    // if user was not found, throws new App error
    throw new AppError("User was not found", 404);
  }

  const updatedUser: UserModel = await db_user.updateUser(
    userId,
    userData.fullName,
    userData.phoneNumber,
    userData.birthday,
    role as RoleEnum,
  );

  return updatedUser;
}

// finds user by user_id and returns it
export async function getUserProfile(userId: string): Promise<UserModel> {
  const user = await db_user.getUserById(userId);
  if (!user) {
    // if user was not found, throws new App error
    throw new AppError("User was not found", 404);
  }

  return user;
}

// service that authorizes user request by user role, throws error if unauthorized
export async function authorizeUserByRole(userId: string, roles: string[]) {
  roles = roles.map((r) => r.toUpperCase()); //make sure that the roles are in upper case like in the DB
  const user: UserModel | null = await db_user.getUserById(userId);
  if (!user) {
    // if user was not found, throws new App error
    throw new AppError("User was not found", 404);
  }
  if (!user.role) {
    // user should have role but if not, throw error
    throw new AppError("User has no role", 500);
  }
  if (!roles.includes(user.role)) {
    // test if user role is authorized, roles include all acceptable roles
    throw new AppError("Forbidden: Unauthorized role", 403);
  }
}

// service that creates pending payment and returns the created payment
export async function createPayment(
  userId: string,
  event: EventModel,
  body: reserveTicketsBody,
  cancelAt: Date,
) {
  const amount: number =
    body.vipCount * event.vipPrice + body.normalCount * event.normalPrice; // total amount
  const payment: PaymentModel = await db_user.createPendingPayment(
    amount,
    cancelAt,
    userId,
    event.eventId,
  );
  if (!payment) {
    // if something went wrong with the payment creation, throws error
    throw new AppError("Payment could not be created", 500);
  }
  return payment;
}

// finds payment by payment_id and returns the found payment
export async function getPaymentById(paymentId: string): Promise<PaymentModel> {
  const payment: PaymentModel | null = await db_user.getPaymentById(paymentId);
  if (!payment) {
    // if no payments were found, throws error
    throw new AppError("Payment was not found", 404);
  }
  return payment;
}

// service for updating payment status and returnig the updated payment
export async function updatePaymentStatus(
  paymentId: string,
  status: PaymentEnum,
  requestTime: number,
): Promise<PaymentModel> {
  const payment: PaymentModel | null = await db_user.getPaymentById(paymentId);
  if (!payment) {
    // if no payment was found, throw error
    throw new AppError("Payment was not found", 404);
  }
  let updatedPayment: PaymentModel | null = await db_user.updatePaymentStatus(
    // update new status to payment
    paymentId,
    status,
  );
  if (status === PaymentEnum.COMPLETED) {
    // if the new status is 'COMPLETED', update payment and cancels_at times
    // set payment time and remove cancels_at date
    updatedPayment = await db_user.updatePaymentPayTime(
      paymentId,
      new Date(requestTime),
    );
    updatedPayment = await db_user.updatePaymentCancelsAt(paymentId, null);
  }
  if (!updatedPayment) {
    // if something went wrong with the payment update, throws error
    throw new AppError("Payment status could not be updated", 500);
  }
  return updatedPayment;
}

// find all users completed payments and return them
export async function getCompletePaymentsByUserId(
  userId: string,
): Promise<PaymentModel[]> {
  const paymentList: PaymentModel[] | null =
    await db_user.getCompletePaymentsByUser(userId);
  if (!paymentList) {
    // throw error if no payments were found
    throw new AppError("Payments could not be get", 500);
  }
  return paymentList;
}
