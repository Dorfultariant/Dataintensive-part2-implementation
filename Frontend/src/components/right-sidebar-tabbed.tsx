import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

import type {
  EventDto,
  paymentDto,
  reserveTicketsBody,
  reserveTicketsResponse,
  UserModel,
} from "@/types/models";
import { usePurchaseTickets, useTickets } from "@/hooks/useUser";

type Props = {
  selectedEvent: EventDto | null;
  user: UserModel | null;
  onPurchaseSuccess: () => void;
};

export function RightSidebarTabs({
  selectedEvent,
  user,
  onPurchaseSuccess,
}: Props) {
  const [tickets, setTickets] = useState({ vipCount: 0, normalCount: 1 });
  const { reserveOrder, payOrder, error } = usePurchaseTickets();
  const { fetchTickets } = useTickets();
  const [purchaseState, setPurchaseState] = useState<
    | "idle"
    | "reserving"
    | "awaiting-payment"
    | "processing-payment"
    | "completed"
    | "error"
    | "cancelled"
  >("idle");
  const [payments, setPayments] = useState<paymentDto[]>([]);
  const [ticketsLoaded, setTicketsLoaded] = useState(false);

  async function loadTickets() {
    if (!user) {
      return;
    }
    try {
      const res = await fetchTickets();
      if (res) {
        setPayments(res.payments);
        setTicketsLoaded(true);
      }
    } catch (err) {
      console.error("Failed to fetch tickets", err);
    }
  }
  const [reservation, setReservation] = useState<reserveTicketsResponse | null>(
    null,
  );

  let totalCost = 0;
  if (selectedEvent) {
    totalCost =
      tickets.normalCount * selectedEvent.normalPrice +
      tickets.vipCount * selectedEvent.vipPrice;
  }
  async function handleReserve() {
    if (!selectedEvent) {
      return;
    }
    try {
      setPurchaseState("reserving");
      const payload: reserveTicketsBody = {
        eventId: selectedEvent.eventId,
        vipCount: tickets.vipCount,
        normalCount: tickets.normalCount,
      };
      const response = await reserveOrder(payload);
      setReservation(response);
      setPurchaseState("awaiting-payment");
    } catch (err) {
      console.error(err);
      setPurchaseState("error");
    }
  }
  async function handlePayment(authorizePayment: boolean) {
    if (!reservation) {
      return;
    }
    if (authorizePayment) {
      try {
        setPurchaseState("processing-payment");
        await payOrder({
          paymentId: reservation.payment.id,
          authorizePayment,
        });
        setPurchaseState("completed");
        await loadTickets();
        onPurchaseSuccess();
        setTimeout(() => { setPurchaseState("idle"); }, 2000);
      } catch (err) {
        console.error(err);
        setPurchaseState("error");
      }
    } else {
      // Could also send a "CANCEL" request, but the automatic cancel after x minutes should suffice for now
      setPurchaseState("cancelled");
      setTimeout(() => { setPurchaseState("idle"); }, 2000);
    }
  }

  return (
    <aside className="sticky top-0 h-screen w-96 shrink-0 border-l bg-card">
      <Tabs defaultValue="event" className="flex h-full flex-col">
        <TabsList className="mx-4 mt-4 grid grid-cols-3">
          <TabsTrigger value="event">Event</TabsTrigger>
          <TabsTrigger
            value="tickets"
            onClick={() => {
              if (!ticketsLoaded) {
                loadTickets();
              }
            }}
          >
            Tickets
          </TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>
        <TabsContent value="event" className="flex-1 overflow-y-auto p-4">
          {selectedEvent ? (
            <div className="space-y-4 text-left">
              <h2 className="text-xl font-bold">{selectedEvent.eventName}</h2>
              <Separator />
              <div>
                <p className="font-medium">Event Date</p>
                <p>{selectedEvent.eventDate.toLocaleString().toString()}</p>
              </div>
              <div>
                <p className="font-medium">Sale Begins</p>
                <p>{selectedEvent.publishDate.toLocaleString().toString()}</p>
              </div>
              <div>
                <p className="font-medium">Location</p>
                <div className="space-y-1 text-sm">
                  <p>
                    <strong>Street:</strong> {selectedEvent.address.street}
                  </p>
                  <p>
                    <strong>Postal Code:</strong>{" "}
                    {selectedEvent.address.postalCode}
                  </p>
                  <p>
                    <strong>City:</strong> {selectedEvent.address.city}
                  </p>
                  <p>
                    <strong>Country:</strong> {selectedEvent.address.country}
                  </p>
                </div>
              </div>
              <div>
                <p className="font-medium">Organizer</p>
                <p>{selectedEvent.organizerName}</p>
              </div>
              <div>
                <p className="font-medium">Description</p>
                <p>{selectedEvent.description}</p>
              </div>
              <div>
                <p className="font-medium">VIP Price</p>
                <p>{selectedEvent.vipPrice.toFixed(2)} €</p>
              </div>
              <div>
                <p className="font-medium">Normal Price</p>
                <p>{selectedEvent.normalPrice.toFixed(2)} €</p>
              </div>
              <div>
                <p className="font-medium">Available Tickets</p>
                <p>VIP: {selectedEvent.availableVipTickets}</p>
                <p>Normal: {selectedEvent.availableNormalTickets}</p>
              </div>
              <div className="space-y-3">
                <p className="font-medium">Ticket Quantities</p>
                <div>
                  <label className="mb-1 block text-sm">Normal Tickets</label>
                  <input
                    disabled={
                      purchaseState !== "idle" && purchaseState !== "cancelled"
                    }
                    type="number"
                    min={0}
                    max={selectedEvent.availableNormalTickets}
                    value={tickets.normalCount}
                    onChange={(e) =>
                      setTickets({
                        ...tickets,
                        normalCount: Number(e.target.value),
                      })
                    }
                    className="w-full rounded border p-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm">VIP Tickets</label>
                  <input
                    disabled={
                      purchaseState !== "idle" && purchaseState !== "cancelled"
                    }
                    type="number"
                    min={0}
                    max={selectedEvent.availableVipTickets}
                    value={tickets.vipCount}
                    onChange={(e) =>
                      setTickets({
                        ...tickets,
                        vipCount: Number(e.target.value),
                      })
                    }
                    className="w-full rounded border p-2"
                  />
                </div>
              </div>{" "}
              <div>
                <p className="font-medium">Total</p>

                <p>{totalCost.toFixed(2)} €</p>
              </div>
              {purchaseState === "idle" && (
                <Button onClick={handleReserve} className="w-full">
                  Purchase Ticket
                </Button>
              )}
              {purchaseState === "reserving" && (
                <div className="rounded border p-3">
                  <div className="font-semibold">RESERVATION SENT</div>
                  <div className="text-sm text-muted-foreground">
                    Waiting for backend response...
                  </div>
                </div>
              )}
              {purchaseState === "awaiting-payment" && reservation && (
                <div className="space-y-3 rounded border p-3">
                  <div className="font-semibold">Reservation Created</div>
                  <div>Amount: €{reservation.payment.amount}</div>
                  <div>Status: {reservation.payment.status}</div>
                  <div className="flex gap-2">
                    <Button
                      className="flex-1"
                      onClick={() => handlePayment(true)}
                    >
                      Accept Payment
                    </Button>

                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => handlePayment(false)}
                    >
                      Reject
                    </Button>
                  </div>
                </div>
              )}
              {purchaseState === "processing-payment" && (
                <div className="rounded border p-3">Processing payment...</div>
              )}
              {purchaseState === "completed" && (
                <div className="rounded border border-green-600 p-3 text-green-600">
                  Purchase completed successfully.
                </div>
              )}
              {purchaseState === "error" && (
                <div className="rounded border border-red-600 p-3">
                  {error ?? "Reservation expired or payment failed"}
                </div>
              )}
              {purchaseState === "cancelled" && (
                <div className="rounded border border-orange-600 p-3">
                  Purchase cancelled.
                </div>
              )}
            </div>
          ) : (
            <div className="text-muted-foreground">
              Select an event to view details.
            </div>
          )}
        </TabsContent>
        <TabsContent value="tickets" className="flex-1 overflow-y-auto p-4">
          <h2 className="mb-4 text-lg font-semibold">My Tickets</h2>
          {!user ? (
            <p className="text-muted-foreground">
              Please login to view your tickets.
            </p>
          ) : (
            <div className="space-y-3 text-left">
              {payments.map((payment, index) => (
                <div key={index} className="rounded-lg border p-3">
                  <div className="font-medium">{payment.tickets.eventName}</div>
                  <div className="text-sm text-muted-foreground">
                    {payment.tickets.eventAddress}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Event:{" "}
                    {new Date(payment.tickets.eventDate).toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Normal Tickets: {payment.tickets.normalCount}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    VIP Tickets: {payment.tickets.vipCount}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Amount: €{payment.payment.amount.toFixed(2)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Status: {payment.payment.status.toString()}
                  </div>

                  {payment.payment.paymentTime && (
                    <div className="text-sm text-muted-foreground">
                      Paid:{" "}
                      {new Date(payment.payment.paymentTime).toLocaleString()}
                    </div>
                  )}
                </div>
              ))}

              {ticketsLoaded && payments.length === 0 && (
                <p className="text-muted-foreground">No purchased tickets.</p>
              )}
            </div>
          )}
        </TabsContent>{" "}
        <TabsContent value="profile" className="flex-1 overflow-y-auto p-4">
          <h2 className="mb-4 text-lg font-semibold">Profile</h2>

          <div className="space-y-4 text-left">
            <div>
              <p className="font-medium">Name</p>
              <p>{user?.fullName}</p>
            </div>
            <div>
              <p className="font-medium">Email</p>
              <p>{user?.email}</p>
            </div>
            <div>
              <p className="font-medium">Phonenumber</p>
              <p>{user?.phoneNumber}</p>
            </div>
            <div>
              <p className="font-medium">Birthday</p>
              <p>{user?.birthday?.toLocaleString().toString()}</p>
            </div>
            <div>
              <p className="font-medium">Joined</p>
              <p>{user?.creationDate?.toLocaleString().toString()}</p>
            </div>
            <Button variant="outline" className="w-full">
              Edit Profile
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </aside>
  );
}
