import { Request, Response, NextFunction } from "express";
import {
  profileUpdateBody,
  profileDataResponse,
  reserveTicketsResponse,
  reserveTicketsBody,
} from "./types";
import { AuthenticatedRequest } from "../middleware/auth.middleware";
import { AppError } from "../utils/errors";

import * as UserService from "../services/user.service";
import * as EventService from "../services/event.service";
import * as TicketService from "../services/ticket.service";
import {
  UserModel,
  EventModel,
  PaymentModel,
  TicketStatus,
} from "../database/models";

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
    createdAt: user.creationDate,
  };
}

export async function updateUserProfile(
  req: AuthenticatedRequest,
  res: Response<profileDataResponse>,
  next: NextFunction,
) {
  try {
    if (!req.body.user) {
      throw new AppError("Unauthorized: client must be authenticated", 401);
    }
    const { user, organizer } = req.body;
    if (!req.authUser) {
      throw new AppError("Unauthorized: client must be authenticated", 401);
    }
    const userid = req.authUser.userId;
    console.log("Userid: ", userid);
    console.log("User: ", user);
    console.log("organizer: ", organizer);

    if (!user.fullName || !user.birthday || !user.phoneNumber) {
      throw new AppError("Invalid profile data", 400);
    }

    if (organizer) {
      const dbUser: UserModel = await UserService.updateUserProfile(
        userid,
        "ORGANIZER",
        user,
      );
      const dbOrganizer: UserModel = await EventService.createOrganizer(
        userid,
        {
          user,
          organizer,
        },
      );
    }

    const resp: profileDataResponse = formatProfileDataresponse(user);

    return res.status(200).json(resp);
  } catch (e: unknown) {
    next(e);
  }
}

export async function getUserProfile(
  req: AuthenticatedRequest,
  res: Response<profileDataResponse>,
  next: NextFunction,
) {
  try {
    if (!req.authUser) {
      throw new AppError("Unauthorized: client must be authenticated", 401);
    }
    const { userId, email } = req.authUser;

    const user = await UserService.getUserProfile(userId);

    const resp: profileDataResponse = formatProfileDataresponse(user);

    return res.status(200).json(resp);
  } catch (e: unknown) {
    next(e);
  }
}

export async function reserveEventTickets(
  req: AuthenticatedRequest,
  res: Response<reserveTicketsResponse>,
  next: NextFunction,
) {
  try {
    if (!req.authUser) {
      throw new AppError("Unauthorized: client must be authenticated", 401);
    }
    const { userId, email } = req.authUser;

    const body: reserveTicketsBody = req.body;
    if (!body.eventId || body.vipCount < 0 || body.normalCount < 0) {
      throw new AppError("Invalid ticket data", 400);
    }
    // querry event for ticket prices and deciding expiration time for tickets
    const event: EventModel = await EventService.getEventById(body.eventId);
    const cancelAt: Date = new Date(Date.now() + 10 * 60 * 1000); // reserved tickets cancel in 10 minutes (same for payment and tickets)

    // create pending payment and reserved tickets
    const pendingPayment: PaymentModel = await UserService.createPayment(
      userId,
      event,
      body,
      cancelAt,
    );
    await TicketService.createTickets(
      userId,
      body,
      event,
      pendingPayment,
      cancelAt,
    );

    return res.status(200).json({
      payment: {
        id: pendingPayment.paymentId,
        amount: pendingPayment.amount,
        status: pendingPayment.paymentStatus,
      },
      tickets: {
        cancelsAt: pendingPayment.cancelsAt,
      },
    });
  } catch (e: unknown) {
    next(e);
  }
}
