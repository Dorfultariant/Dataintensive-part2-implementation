import { Request, Response, NextFunction } from "express";
import {
  profileUpdateBody,
  profileDataResponse,
  reserveTicketsResponse,
  reserveTicketsBody,
  completePaymentBody,
  completePaymentResponse,
  paymentsResponse,
  mapProfileDataResponse,
  mapPaymentList,
  mapPaymentResponse,
  mapReserveTicketResponse,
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
  PaymentEnum,
  TicketModel,
  RoleEnum,
  TicketCountsDto,
  TicketCountsPerPayment,
  OrganizerModel
} from "../database/models";
import { signToken } from "./auth.controller";

/* 
    Controller functions for the user routes
*/

// updates new user profile iformation and creates organizer if needed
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

    let dbUser: UserModel | null = null;
    let dbOrg: OrganizerModel | null = null;
    let newToken: string | null = null;
    if (organizer) {
      dbUser = await UserService.updateUserProfile(
        userid,
        RoleEnum.ORGANIZER,
        user,
      );
      dbOrg = await EventService.createOrganizer(userid, {
        user,
        organizer,
      });
      newToken = signToken(dbUser.userId, dbUser.email, dbOrg.organizerId);
    } else {
      dbUser = await UserService.updateUserProfile(
        userid,
        RoleEnum.ATTENDEE,
        user,
      );
    }
    
    const resp: profileDataResponse = mapProfileDataResponse(dbUser, newToken);

    return res.status(200).json(resp);
  } catch (e: unknown) {
    next(e);
  }
}

// responds with user's profile information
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

    const resp: profileDataResponse = mapProfileDataResponse(user);

    return res.status(200).json(resp);
  } catch (e: unknown) {
    next(e);
  }
}

// reserves requested tickets if they are available and returns information about the payment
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
    if (!body.eventId || (body.vipCount < 1 && body.normalCount < 1)) {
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
    //console.log(body, event, mapReserveTicketResponse(pendingPayment));

    return res.status(200).json(mapReserveTicketResponse(pendingPayment));
  } catch (e: unknown) {
    next(e);
  }
}

// function for updating tickets' status and related payment's status
async function updatePaymentStatus(
  paymentId: string,
  tickets: TicketModel[],
  ticketStatus: TicketStatus,
  paymentStatus: PaymentEnum,
  requestTime: number,
): Promise<PaymentModel> {
  for (const ticket of tickets) {
    // update tickets' status
    await TicketService.updateTicketStatus(
      ticket.ticketId,
      ticketStatus,
      requestTime,
    );
  }
  const payment: PaymentModel = await UserService.updatePaymentStatus(
    //update payment status
    paymentId,
    paymentStatus,
    requestTime,
  );
  return payment;
}

// completes the payment based on the user request and returns payment information
export async function completePayment(
  req: AuthenticatedRequest,
  res: Response<completePaymentResponse>,
  next: NextFunction,
) {
  try {
    if (!req.authUser) {
      throw new AppError("Unauthorized: client must be authenticated", 401);
    }
    const body: completePaymentBody = req.body;
    if (!body.paymentId || "authorizePayment" in body === false) {
      throw new AppError("Invalid payment data", 400);
    }
    const requestTime: number = Date.now(); // use this to check if the payment has expired
    const { userId, email } = req.authUser;
    let payment: PaymentModel = await UserService.getPaymentById(
      body.paymentId,
    ); //throws error if not found
    if (payment.paymentStatus === PaymentEnum.COMPLETED) {
      // check if the payment is already complete
      throw new AppError("Payment is already complete!", 400);
    }
    const tickets: TicketModel[] = await TicketService.getTicketsByPaymentId(
      body.paymentId,
    );

    if (payment.cancelsAt != null && payment.cancelsAt.getTime() < requestTime) {
      // check that the payment is still valid to be completed
      await updatePaymentStatus(
        body.paymentId,
        tickets,
        TicketStatus.CANCELLED,
        PaymentEnum.FAILED,
        requestTime,
      ); // update payment status to failed
      throw new AppError("Payment has expired", 400);
    }

    if (body.authorizePayment) {
      // update payment status to completed and tickets to paid
      payment = await updatePaymentStatus(
        body.paymentId,
        tickets,
        TicketStatus.PAID,
        PaymentEnum.COMPLETED,
        requestTime,
      );
    } else if (!body.authorizePayment) {
      // update payment status to failed and tickets to cancelled
      payment = await updatePaymentStatus(
        body.paymentId,
        tickets,
        TicketStatus.CANCELLED,
        PaymentEnum.FAILED,
        requestTime,
      );
    } else {
      throw new AppError("Invalid payment data", 400);
    }
    return res.status(200).json(mapPaymentResponse(payment));
  } catch (e: unknown) {
    next(e);
  }
}

 //takes in get request and return paymentResponse
export async function getCompleteUserPayments(
  req: AuthenticatedRequest,
  res: Response<paymentsResponse>,
  next: NextFunction,
) {
  try {
    if (!req.authUser) {
      throw new AppError("Unauthorized: client must be authenticated", 401);
    }
    const { userId, email } = req.authUser;
    const paymentList: PaymentModel[] = await UserService.getCompletePaymentsByUserId(userId); // list of payments for the authenticated user
    
    const eventIds: string[] = paymentList.map(p => p.fkEventId); // events ids
    const paymentIds: string[] = paymentList.map(p => p.paymentId); // payment ids

    const eventList: EventModel[] = await EventService.getEventsByIds(eventIds); // list of events for user's payments
    const ticketList: TicketCountsPerPayment[] = await TicketService.getTicketCountsByPaymentIds(paymentIds); // list of ticket counts for user's payments

    return res.status(200).json(mapPaymentList(paymentList, ticketList, eventList));
  } catch (e) {
    next(e);
  }
}