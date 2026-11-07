import { PaymentEnum, RoleEnum, TicketStatus } from "../database/models";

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