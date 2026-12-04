// NOTE: Should match the table formats in PostGreSQL
// NOTE: Use "snake_case" for column names in postgreSQL tables
// NOTE: Use "camelCase" for column names in Typescript models
//
// Postgresql uses "UUID" for the primary key to have statistically unique enough ids across DBs

// Since the 'role' and 'payment status' are of predefined values, use enums
// Not entirely sure how much this could cause problems down the line but we do not
// worry about that here
export enum RoleEnum {
  ATTENDEE = "ATTENDEE",
  ORGANIZER = "ORGANIZER",
  ADMIN = "ADMIN",
}

export enum PaymentEnum {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
}

// User database
export type UserModel = {
  userId: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  birthday: Date;
  role: RoleEnum;
  homeRegionId: string;
  creationDate: Date;
};

export type AuthModel = {
  authId: string;
  passwordHash: string;
  fkUserId: string;
};

export type PaymentModel = {
  paymentId: string;
  amount: number;
  paymentStatus: PaymentEnum;
  creationTime: Date;
  paymentTime: Date | null;
  cancelsAt: Date | null;
  fkUserId: string;
  fkEventId: string;
};

// Event database
export type RegionModel = {
  regionId: string;
  regionCode: string;
};

export type LocationModel = {
  locationId: string;
  country: string;
  city: string;
  street: string;
  postalcode: string;
  fkRegionId: string;
};

export type OrganizerModel = {
  organizerId: string;
  organizationName: string;
  companyName: string;
  companyEmail: string;
  companyContactName: string;
  description: string;
  joined: Date;
  fkUserId: string;
  fkRegionId: string;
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

export type TicketCountsDto = {
  eventId: string;
  vipSold: number;
  normalSold: number;
};

export type TicketCountsPerPayment = {
  paymentId: string;
  vipSold: number;
  normalSold: number;
};

// Data transmission object format as the related information needs to be passed
// (address, number of available tickets and actual organizer name rather than just IDs)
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

// Tickets database
export enum TicketType {
  NORMAL = "NORMAL",
  VIP = "VIP",
}

export enum TicketStatus {
  RESERVED = "RESERVED",
  PAID = "PAID",
  CANCELLED = "CANCELLED",
  EXPIRED = "EXPIRED",
}

export type TicketModel = {
  ticketId: string;
  ticketType: TicketType;
  ticketStatus: TicketStatus;
  reserveTime: Date;
  purchaseTime: Date | null;
  expiresAt: Date | null;
  cancelsAt: Date | null;
  // Yes these are not really foreign keys, but they are used as such (link tables)
  // on app service logic level instead of in the Postgresql internals
  fkUserId: string;
  fkEventId: string;
  fkPaymentId: string;
};
