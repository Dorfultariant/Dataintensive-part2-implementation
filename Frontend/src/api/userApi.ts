import { patchJSON, getJSON, postJSON } from "@/services/utils";
import type {
  UpdateProfileRequest,
  UserModel,
  UserProfileResponse,
  reserveTicketsBody,
  reserveTicketsResponse,
  completePaymentBody,
  completePaymentResponse,
  paymentsResponse,
} from "@/types/models";

export async function updateProfileApi(
  payload: UpdateProfileRequest,
): Promise<UserProfileResponse> {
  return await patchJSON("/user/update-profile", payload);
}

export async function getUserProfile(): Promise<UserModel> {
  return await getJSON("/user/profile");
}

export async function reserveTicket(
  eventTicketReserve: reserveTicketsBody,
): Promise<reserveTicketsResponse> {
  return await postJSON("/user/reserve-tickets", eventTicketReserve);
}

export async function purchaseTicket(
  eventTicketPurchase: completePaymentBody,
): Promise<completePaymentResponse> {
  return await postJSON("/user/make-payment", eventTicketPurchase);
}

export async function fetchAllTickets(): Promise<paymentsResponse> {
  return getJSON("/user/all-user-payments");
}
