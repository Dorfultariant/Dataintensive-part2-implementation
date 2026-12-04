import { useCallback, useEffect, useState } from "react";
import type {
  EventDto,
  CreateEventRequest,
  UpdateEventRequest,
  DeleteEventRequest,
} from "@/types/models";

import {
  fetchAllEvents,
  fetchAllOrganizersEvents,
  insertEvent,
  updateEvent,
  deleteEvent,
} from "@/api/eventApi";

export function useEvents(organizerId?: string) {
  const [events, setEvents] = useState<EventDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = organizerId
        ? await fetchAllOrganizersEvents(organizerId)
        : await fetchAllEvents();
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load events");
    } finally {
      setLoading(false);
    }
  }, [organizerId]);

  useEffect(() => {
    reload();
  }, [reload]);

  return {
    events,
    loading,
    error,
    reload,
  };
}

export function useManageEvents() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const addEvent = async (payload: CreateEventRequest) => {
    try {
      setLoading(true);
      setError(null);

      return await insertEvent(payload);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to add event";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const modifyEvent = async (payload: UpdateEventRequest) => {
    try {
      setLoading(true);
      setError(null);
      console.log(payload);
      return await updateEvent(payload);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to update event";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const removeEvent = async (eventId: string) => {
    try {
      setLoading(true);
      setError(null);
      await deleteEvent({
        eventId,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete event";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  return {
    addEvent,
    modifyEvent,
    removeEvent,
    loading,
    error,
  };
}
