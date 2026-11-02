import { RoleEnum, TicketStatus } from"../database/models"

// NOTE: Helps typing the request and response objects
export type PasswordAuthenticationResponse = {
  authenticated: boolean;
  token?: string;
  user: {
    email: string;
  };
};

export type PasswordLoginBody = {
  email: string;
  password: string;
};


export type profileUpdateBody = {
  fullName: string;
  phoneNumber: string;
  birthday: Date;
  role: RoleEnum;
};

export type profileDataResponse = {
  email: string;
  fullName: string;
  phoneNumber: string;
  birthday: Date;
  role: RoleEnum;
  createdAt: Date;
}

export type reserveTicketsBody = {
  eventId: string;
  vipCount: number;
  normalCount: number;
}

export type reserveTicketsResponse = {
  payment: {
    amount: number;
    status: string;
  }
  tickets: {
    expiresAt: Date;
    status: TicketStatus;
  }
}