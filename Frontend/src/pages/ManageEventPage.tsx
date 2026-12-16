import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { useEvents, useManageEvents } from "@/hooks/useEvent";
import type { EventDto } from "@/types/models";

type Operation = "ADD" | "MODIFY" | "DELETE";

// The datetime is relative to organizers time, which should probably include the option to specify timezones
// but that is not required for the MVP
function toDatetimeLocal(date?: string): string {
  if (!date) {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  }

  const d = new Date(date);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

const emptyForm: EventDto = {
  eventId: "",
  eventName: "",
  description: "",
  eventDate: new Date(),
  publishDate: new Date(),
  maxVipTickets: 0,
  availableNormalTickets: 0,
  maxNormalTickets: 0,
  availableVipTickets: 0,
  vipPrice: 0,
  normalPrice: 0,
  address: {
    country: "",
    city: "",
    street: "",
    postalCode: "",
  },
  organizerId: "",
  organizerName: "",
};

export default function ManageEventPage() {
  const {
    events,
    loading: eventsLoading,
    error: eventsError,
    reload,
  } = useEvents(true);

  // console.log("Frontend events: ", events);

  const { addEvent, modifyEvent, removeEvent, loading, error } =
    useManageEvents();

  // determine the action for event
  const [operation, setOperation] = useState<Operation>("ADD");
  const [selectedEvent, setSelectedEvent] = useState<EventDto | null>(null);
  const [form, setForm] = useState<EventDto>(emptyForm);

  useEffect(() => {
    if (!selectedEvent) {
      return;
    }

    setForm({
      eventId: selectedEvent.eventId,
      eventName: selectedEvent.eventName,
      description: selectedEvent.description,
      eventDate: selectedEvent.eventDate,
      publishDate: selectedEvent.publishDate,
      maxVipTickets: selectedEvent.maxVipTickets,
      availableNormalTickets: selectedEvent.availableNormalTickets,
      maxNormalTickets: selectedEvent.maxNormalTickets,
      availableVipTickets: selectedEvent.availableVipTickets,
      vipPrice: selectedEvent.vipPrice,
      normalPrice: selectedEvent.normalPrice,
      address: {
        country: selectedEvent.address.country,
        city: selectedEvent.address.city,
        street: selectedEvent.address.street,
        postalCode: selectedEvent.address.postalCode,
      },
      organizerId: selectedEvent.organizerId,
      organizerName: selectedEvent.organizerName,
    });
  }, [selectedEvent]);

  // Clear fields for new events
  function handleNewEvent() {
    setSelectedEvent(null);
    setOperation("ADD");
    setForm(emptyForm);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Reduces accidential misclicks
    const confirmed = window.confirm(
      `Confirm ${operation.toLowerCase()} event?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      switch (operation) {
        case "ADD":
          await addEvent({
            event: form,
          });
          break;

        case "MODIFY":
          if (!selectedEvent) {
            return;
          }
          // console.log(form);
          await modifyEvent({
            eventId: selectedEvent.eventId,
            event: form,
          });
          break;

        case "DELETE":
          if (!selectedEvent) {
            return;
          }
          await removeEvent(selectedEvent.eventId);
          break;
      }
      await reload();
      if (operation === "ADD" || operation === "DELETE") {
        setForm(emptyForm);
      }
    } catch {
      // Hook should handle
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link to="/" className="text-lg font-semibold">
            Events
          </Link>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <Card>
            <CardHeader>
              <CardTitle>My Events</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" onClick={handleNewEvent}>
                New Event
              </Button>
              {eventsLoading && <p>Loading...</p>}
              {eventsError && <p className="text-red-500">{eventsError}</p>}
              {events.map((event) => (
                <button
                  key={event.eventId}
                  type="button"
                  onClick={() => {
                    setSelectedEvent(event);
                    setOperation("MODIFY");
                  }}
                  className="w-full rounded border p-3 text-left hover:bg-accent"
                >
                  <div className="font-medium">{event.eventName}</div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(event.eventDate).toLocaleString()}
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>{operation} Event</CardTitle>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={operation === "ADD" ? "default" : "outline"}
                  onClick={() => setOperation("ADD")}
                >
                  Add
                </Button>
                <Button
                  type="button"
                  variant={operation === "MODIFY" ? "default" : "outline"}
                  disabled={!selectedEvent}
                  onClick={() => setOperation("MODIFY")}
                >
                  Modify
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  disabled={!selectedEvent}
                  onClick={() => setOperation("DELETE")}
                >
                  Delete
                </Button>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Event Name</Label>
                  <Input
                    disabled={operation === "DELETE"}
                    value={form.eventName}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        eventName: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    disabled={operation === "DELETE"}
                    value={form.description}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        description: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label>Event Date</Label>
                    <Input
                      type="datetime-local"
                      disabled={operation === "DELETE"}
                      value={toDatetimeLocal(form.eventDate.toString())}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          eventDate: new Date(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div>
                    <Label>Publish Date</Label>
                    <Input
                      type="datetime-local"
                      disabled={operation === "DELETE"}
                      value={toDatetimeLocal(form.publishDate.toString())}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          publishDate: new Date(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label>VIP Tickets</Label>
                    <Input
                      type="number"
                      disabled={operation === "DELETE"}
                      value={form.maxVipTickets}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          maxVipTickets: Number(e.target.value),
                        })
                      }
                    />
                  </div>

                  <div>
                    <Label>Normal Tickets</Label>

                    <Input
                      type="number"
                      disabled={operation === "DELETE"}
                      value={form.maxNormalTickets}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          maxNormalTickets: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label>VIP Price</Label>

                    <Input
                      type="number"
                      step="0.01"
                      disabled={operation === "DELETE"}
                      value={form.vipPrice}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          vipPrice: Number(e.target.value),
                        })
                      }
                    />
                  </div>

                  <div>
                    <Label>Normal Price</Label>

                    <Input
                      type="number"
                      step="0.01"
                      disabled={operation === "DELETE"}
                      value={form.normalPrice}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          normalPrice: Number(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-base">Address</Label>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label>Country</Label>
                      <Input
                        disabled={operation === "DELETE"}
                        value={form.address.country}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: {
                              ...form.address,
                              country: e.target.value,
                            },
                          })
                        }
                      />
                    </div>

                    <div>
                      <Label>City</Label>

                      <Input
                        disabled={operation === "DELETE"}
                        value={form.address.city}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: {
                              ...form.address,
                              city: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label>Street</Label>

                      <Input
                        disabled={operation === "DELETE"}
                        value={form.address.street}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: {
                              ...form.address,
                              street: e.target.value,
                            },
                          })
                        }
                      />
                    </div>

                    <div>
                      <Label>Postal Code</Label>

                      <Input
                        disabled={operation === "DELETE"}
                        value={form.address.postalCode}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            address: {
                              ...form.address,
                              postalCode: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                  </div>
                </div>

                {error && <p className="text-red-500">{error}</p>}

                <Button
                  type="submit"
                  className="w-full"
                  disabled={loading || (operation !== "ADD" && !selectedEvent)}
                >
                  {loading
                    ? "Processing..."
                    : operation === "DELETE"
                      ? "Delete Event"
                      : operation === "MODIFY"
                        ? "Update Event"
                        : "Create Event"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
