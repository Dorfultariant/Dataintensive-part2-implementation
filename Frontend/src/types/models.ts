export const userRole = {
  ATTENDEE: "ATTENDEE",
  ORGANIZER: "ORGANIZER",
  ADMIN: "ADMIN",
} as const;

export const PaymentEnum = {
  PENDING: "PENDING",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
} as const;

export type UserModel = {
  userId: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  birthday: Date;
  role: typeof userRole;
  homeRegionId: string;
  creationDate: Date;
};

export type AuthModel = {
  authId: string;
  passwordHash: string;
  fkUserId: string;
};

export type LoginResponse = {
  authenticated: boolean;
  hasProfile: boolean;
  token: string;
  user: { email: string };
};

export type EventModel = {
  eventId: string;
  eventName: string;
  description: string;
  eventDate: Date;
  publishDate: Date;
  maxVipTickets: number;
  maxNormalTickets: number;
  vipPrice: number;
  normalPrice: number;
  fkLocationId: string;
  fkOrganizerId: string;
};

export type Address = {
  country: string;
  city: string;
  street: string;
  postalCode: string;
};

export type EventDto = {
  eventId: string;
  eventName: string;
  description: string;
  eventDate: Date;
  publishDate: Date;
  maxVipTickets: number;
  availableVipTickets: number;
  maxNormalTickets: number;
  availableNormalTickets: number;
  vipPrice: number;
  normalPrice: number;
  address: Address;
  organizerId: string;
  organizerName: string;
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

export type OrganizerModel = {
  organizerId: string;
  organizationName: string;
  companyName: string;
  companyEmail: string;
  companyContactName: string;
  description: string;
  joined: Date;
  userId: string;
  fkRegionId: string;
};

export type EventInfoModel = {
  eventId: string;
  eventName: string;
  description: string;
  eventTimestamp: Date;
  publishDate: Date;
  maxVipTickets: number;
  availableVipTickets: number;
  maxNormalTickets: number;
  availableNormalTickets: number;
  vipPrice: number;
  normalPrice: number;
  address: string;
  organizerName: string;
};

/* src: https://stackoverflow.com/questions/79688441/typescript-enum-alternative-following-the-use-of-erasablesyntaxonly-flag */
export const ticketType = {
  NORMAL: "NORMAL",
  VIP: "VIP",
} as const;

export const ticketStatus = {
  RESERVED: "RESERVED",
  PAID: "PAID",
  CANCELLED: "CANCELLED",
  EXPIRED: "EXPIRED",
} as const;

export type TicketModel = {
  ticketId: string;
  ticketStatus: typeof ticketStatus;
  ticketType: typeof ticketType;
  purchaseDate: Date;
  fkUserId: string;
  fkEventId: string;
  fkPaymentId: string;
};

// directly from backend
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
};

export type completePaymentResponse = {
  payment: {
    id: string;
    amount: number;
    status: typeof ticketStatus;
    paymentTime: Date;
  };
};

export type paymentDto = {
  payment: {
    amount: number;
    status: typeof PaymentEnum;
    paymentTime: Date | null;
  };
  tickets: {
    normalCount: number;
    vipCount: number;
    eventName: string;
    eventAddress: string;
    eventDate: Date;
  };
};

export type paymentsResponse = {
  payments: paymentDto[];
};

// REQUEST SPECIFICS
export type ProfileRequest = {
  fullName: string;
  phoneNumber: string;
  birthday: string;
};

export type OrganizerRequest = {
  organizationName: string;
  companyName: string;
  companyEmail: string;
  companyContactName: string;
  description: string;
};

export type UpdateProfileRequest = {
  user: ProfileRequest;
  organizer: OrganizerRequest | null;
};

// Potentially obsolete, depending on the hook logic
export type UserProfileResponse = {
  userId: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  birthday: string;
  token?: string | null
};

// From backend
export type profileDataResponse = {
  email: string;
  fullName: string;
  phoneNumber: string;
  birthday: Date;
  role: typeof userRole;
  createdAt: Date;
};
