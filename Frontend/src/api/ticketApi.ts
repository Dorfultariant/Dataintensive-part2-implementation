import { getJSON, postJSON } from "@/services/utils";
import type { UserModel, TicketModel } from "@/types/models";

export async function fetchAllTickets(): Promise<any[]> {
  return getJSON("/ticket/all-user-tickets");
}

export async function addTicket(
  user: UserModel,
  ticket: TicketModel,
): Promise<TicketModel> {
  return postJSON("/ticket/add-user-ticket", { user, ticket });
}

export async function deleteTicket(
  user: UserModel,
  ticket: TicketModel,
): Promise<null> {
  return postJSON("/ticket/delete-user-ticket", { user, ticket });
}
