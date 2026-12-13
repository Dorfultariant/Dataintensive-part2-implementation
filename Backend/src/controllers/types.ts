import {
  EventModel,
  Address,
  PaymentEnum,
  PaymentModel,
  RoleEnum,
  TicketStatus,
  UserModel,
  EventDto,
  TicketCountsPerPayment
} from "../database/models";

// NOTE: Helps typing the request and response objects
export type PasswordAuthenticationResponse = {
  authenticated: boolean;
  token?: string;
  hasProfile: boolean;
  user: {
    email: string;
  };
};

export type PasswordLoginBody = {
  email: string;
  password: string;
};

export type UpdateUserForm = {
  fullName: string;
  phoneNumber: string;
  birthday: Date;
};

// From frontend side
export type profileUpdateBody = {
  user: UpdateUserForm;
  organizer: {
    organizationName: string;
    companyName: string;
    companyEmail: string;
    companyContactName: string;
    description: string;
  } | null;
};

export type profileDataResponse = {
  email: string;
  fullName: string;
  phoneNumber: string;
  birthday: Date;
  role: RoleEnum;
  createdAt: Date;
  token?: string | null;
};

export type reserveTicketsBody = {
  eventId: string;
  vipCount: number;
  normalCount: number;
};

export type reserveTicketsResponse = {
  payment: {
    id: string;
    amount: number;
    status: string;
  };
  tickets: {
    cancelsAt: Date | null;
  };
};

export type completePaymentBody = {
  paymentId: string;
  authorizePayment: boolean;
};

export type completePaymentResponse = {
  payment: {
    id: string;
    amount: number;
    status: PaymentEnum;
    paymentTime: Date | null;
  };
};

export type paymentDto = {
  payment: {
    amount: number,
    status: PaymentEnum,
    paymentTime: Date | null,
  },
  tickets: {
    normalCount: number,
    vipCount: number,
    eventName: string,
    eventAddress: string,
    eventDate: Date,
  }
}

export type payment = {
  id: string;
  amount: number;
  creation_time: Date;
  payment_time: Date;
};

export type paymentsResponse = {
  payments: paymentDto[];
};

export type CreateEventRequest = {
  event: EventDto;
};

export type UpdateEventRequest = {
  eventId: string;
  event: EventDto;
};

export type DeleteEventRequest = {
  eventId: string;
};

export function mapReserveTicketResponse(
  pendingPayment: PaymentModel,
): reserveTicketsResponse {
  return {
    payment: {
      id: pendingPayment.paymentId,
      amount: pendingPayment.amount,
      status: pendingPayment.paymentStatus,
    },
    tickets: {
      cancelsAt: pendingPayment.cancelsAt,
    },
  };
}

export function mapPaymentResponse(
  payment: PaymentModel,
): completePaymentResponse {
  return {
    payment: {
      id: payment.paymentId,
      amount: payment.amount,
      status: payment.paymentStatus,
      paymentTime: payment.paymentTime,
    },
  };
}

export function mapPaymentList(paymentList: PaymentModel[], ticketList: TicketCountsPerPayment[], eventList: EventModel[]): paymentsResponse {
  const response: paymentsResponse = { payments: paymentList.flatMap(p => {
    const ticket = ticketList.find(t => t.paymentId === p.paymentId);
    const event = eventList.find(e => e.eventId === p.fkEventId);
    if (!event || !ticket) {return []}
    return [{
      payment: {
        amount: p.amount,
        status: p.paymentStatus,
        paymentTime: p.paymentTime 
      },
      tickets: {
        normalCount: ticket.normalSold,
        vipCount: ticket.vipSold,
        eventName: event.eventName,
        eventAddress: event.eventName,
        eventDate: event.eventDate,
      }
    }]
  })}
  return response;
}

export function mapProfileDataResponse(user: UserModel, token: string | null): profileDataResponse {
  return {
    email: user.email,
    fullName: user.fullName,
    phoneNumber: user.phoneNumber,
    birthday: user.birthday,
    role: user.role,
    createdAt: user.creationDate,
    token: token
  };
}
