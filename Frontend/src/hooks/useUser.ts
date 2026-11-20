import { reserveTicket, purchaseTicket } from "@/api/userApi";
// import {
//   storeJWTToken,
//   clearJWTToken,
//   isAuthenticated,
//   getStoredJWTToken,
// } from "@/services/utils";
import { useState } from "react";
// import { useNavigate } from "react-router-dom";
import type {
  // completePaymentResponse,
  completePaymentBody,
  completePaymentResponse,
  reserveTicketsBody,
  reserveTicketsResponse,
  TicketModel,
  // reserveTicketsResponse,
} from "@/types/models";
import { fetchAllTickets } from "@/api/ticketApi";

export function useTickets() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTickets = async (): Promise<TicketModel[] | null> => {
    try {
      setLoading(true);
      setError(null);
      return await fetchAllTickets();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Tickets could not be fetched";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchTickets,
    loading,
    error,
  };
}

export function usePurchaseTickets() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reserveOrder = async (
    payload: reserveTicketsBody,
  ): Promise<reserveTicketsResponse> => {
    try {
      setLoading(true);
      setError(null);
      return await reserveTicket(payload);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Tickets could not be reserved";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const payOrder = async (
    payload: completePaymentBody,
  ): Promise<completePaymentResponse> => {
    try {
      setLoading(true);
      setError(null);
      return await purchaseTicket(payload);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Payment transaction failed";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const cancelOrder = async (eventId: string) => {
    try {
      setLoading(true);
      setError(null);
      // await deleteEvent({
      //   eventId,
      // });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Ticket cancellation failed, unpaid tickets should be deleted automatically after 10 minutes";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  return {
    reserveOrder,
    payOrder,
    cancelOrder,
    loading,
    error,
  };
}
