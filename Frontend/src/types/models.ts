
export const userRole = {
  ATTENDEE: "ATTENDEE",
  ORGANIZER: "ORGANIZER",
  ADMIN: "ADMIN",
} as const;

export type UserModel = {
  userId: string;
  email: string;
  fullName: string;
  phoneNumber: string;
  birthday: Date;
  role: typeof userRole;
  homeRegionId: string,
  creationDate: Date;
};

export type AuthModel = {
  authId: string;
  passwordHash: string;
  fkUserId: string;
};

export type EventModel = {
  eventId: string;
  eventName: string;
  description: string;
  eventTimestamp: Date;
  publishDate: Date;
  maxVipTickets: number;
  maxNormalTickets: number;
  vipPrice: number;
  normalPrice: number;
  fkLocationId: string;
  fkOrganizerId: string;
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
  NORMAL: 'NORMAL',
  VIP: 'VIP'
} as const;

export const ticketStatus = {
  RESERVED: 'RESERVED',
  PAID: 'PAID',
  CANCELLED: 'CANCELLED',
  EXPIRED: 'EXPIRED'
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

