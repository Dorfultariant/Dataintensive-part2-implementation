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
};

export enum PaymentEnum {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
};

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
  paymentTime: Date;
  cancelsAt: Date;
  fkUserId: string;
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

// Tickets database
export enum TicketType {
  NORMAL = 'NORMAL',
  VIP = 'VIP'
};

export enum TicketStatus {
  'RESERVED',
  'PAID',
  'CANCELLED',
  'EXPIRED'
};

export type TicketModel = {
  ticketId: string;
  ticketType: TicketType;
  ticketStatus: TicketStatus;
  reserveTime: Date;
  purchaseTime: Date;
  expiresAt: Date;
  cancelsAt: Date;
  // Yes these are not really foreign keys, but they are used as such (link tables) 
  // on app service logic level instead of in the Postgresql internals
  fkUserId: string;
  fkPaymentId: string;
  fkEventId: string
};

