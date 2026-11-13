import type {
  OrganizerModel,
  PaymentModel,
  TicketModel,
  UserModel,
} from "../../database/models.ts";

export type OrganizerSeed = {
  user: UserModel;
  organizer: OrganizerModel;
};

export type TicketSeedResult = {
  tickets: TicketModel[];
  payments: PaymentModel[];
};
