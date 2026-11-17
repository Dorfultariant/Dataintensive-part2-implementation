import { PaymentEnum, PaymentModel, RoleEnum, TicketStatus, UserModel } from "../database/models";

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
    cancelsAt: Date;
  };
};

export type completePaymentBody = {
  paymentId: string;
  authorizePayment: boolean;
}

export type completePaymentResponse = {
  payment: {
    id: string;
    amount: number;
    status: PaymentEnum;
    paymentTime: Date;
  };
}

export type payment = {
  amount: number;
  status: PaymentEnum;
  paymentTime: Date
}

export type tickets = {
  normalCount: number;
  vipCount: number;
  eventName: string;
  eventDate: Date;
  eventAddress: eventAddress;
}

export type eventAddress = { 
  country: string; 
  city: string; 
  street: string; 
  postalCode: string; 
}

export type paymentDto = {
  payment: payment
  tickets: tickets
}

export type paymentsResponse = {
  payments: paymentDto[]
}

export function mapReserveTicketResponse(pendingPayment: PaymentModel): reserveTicketsResponse {
  return {
    payment: {
      id: pendingPayment.paymentId,
      amount: pendingPayment.amount,
      status: pendingPayment.paymentStatus,
    },
    tickets: {
      cancelsAt: pendingPayment.cancelsAt,
    },  
  }
}

export function mapPaymentResponse(payment: PaymentModel): completePaymentResponse {
  return {
    payment: {
      id: payment.paymentId,
      amount: payment.amount,
      status: payment.paymentStatus,
      paymentTime: payment.paymentTime,
    }
  };
}

export function mapPaymentList(payments: PaymentModel[]): paymentsResponse {
  const paymentList: payment[] =  payments.map(({ amount, paymentStatus, paymentTime }) => ({ 
      amount: amount,
      status: paymentStatus,
      paymentTime: paymentTime
    }));
  return {payments:  []};
}

export function mapProfileDataResponse(user: UserModel): profileDataResponse {
  return {
    email: user.email,
    fullName: user.fullName,
    phoneNumber: user.phoneNumber,
    birthday: user.birthday,
    role: user.role,
    createdAt: user.creationDate,
  };
}