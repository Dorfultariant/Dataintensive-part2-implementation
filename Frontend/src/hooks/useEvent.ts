import { useEffect, useState } from "react";
import type { EventModel } from "@/events/models";
import { fetchAllEvents } from "@/api/eventApi";

export function useEvents() {
  const [events, setEvents] = useState<EventModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadEvents() {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAllEvents();
      setEvents(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to load events",
      );
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    loadEvents();
  }, []);

  return {
    events,
    loading,
    error,
    reload: loadEvents,
  };
}

