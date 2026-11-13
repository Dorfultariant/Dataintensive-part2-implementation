import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

import type {
  EventDto,
  TicketModel,
  reserveTicketsBody,
  reserveTicketsResponse,
  UserModel,
} from "@/types/models";

// type TicketInfo = {
//   id: string;
//   eventName: string;
//   eventDate: string;
// };
//
type Props = {
  selectedEvent: EventDto | null;
  usersTickets: TicketModel[];
  user: UserModel;
};

export function RightSidebarTabs({ selectedEvent, usersTickets, user }: Props) {
  const [tickets, setTickets] = useState({ vipCount: 0, normalCount: 1 });
  let totalCost = 0;
  if (selectedEvent) {
    totalCost =
      tickets.normalCount * selectedEvent.normalPrice +
      tickets.vipCount * selectedEvent.vipPrice;
  }
  async function handlePurchase() {
    console.log(`Event purchase: `, tickets);
  }

  return (
    <aside className="sticky top-0 h-screen w-96 shrink-0 border-l bg-card">
      <Tabs defaultValue="event" className="flex h-full flex-col">
        <TabsList className="mx-4 mt-4 grid grid-cols-3">
          <TabsTrigger value="event">Event</TabsTrigger>
          <TabsTrigger value="tickets">Tickets</TabsTrigger>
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
                <p>{selectedEvent.address}</p>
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
              <Button onClick={handlePurchase} className="w-full">
                Purchase Ticket
              </Button>
            </div>
          ) : (
            <div className="text-muted-foreground">
              Select an event to view details.
            </div>
          )}
        </TabsContent>

        <TabsContent
          value="usersTickets"
          className="flex-1 overflow-y-auto p-4"
        >
          <h2 className="mb-4 text-lg font-semibold">My Tickets</h2>
          <div className="space-y-3 text-left">
            {usersTickets?.map((ticket) => (
              <div key={ticket.ticketId} className="rounded-lg border p-3">
                <div className="font-medium">
                  Status: {ticket.ticketStatus.PAID}
                </div>
                <div className="text-sm text-muted-foreground">
                  Type: {ticket.ticketType.NORMAL}
                </div>
                <div className="text-sm text-muted-foreground">
                  Purchased: {ticket.purchaseDate.toLocaleString().toString()}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  Ticket: #{ticket.ticketId}
                </div>
              </div>
            ))}
            {usersTickets?.length === 0 && (
              <p className="text-muted-foreground">No tickets purchased.</p>
            )}
          </div>
        </TabsContent>
        <TabsContent value="profile" className="flex-1 overflow-y-auto p-4">
          <h2 className="mb-4 text-lg font-semibold">Profile</h2>

          <div className="space-y-4 text-left">
            <div>
              <p className="font-medium">Name</p>
              <p>{user.fullName}</p>
            </div>
            <div>
              <p className="font-medium">Email</p>
              <p>{user.email}</p>
            </div>
            <div>
              <p className="font-medium">Phonenumber</p>
              <p>{user.phoneNumber}</p>
            </div>
            <div>
              <p className="font-medium">Birthday</p>
              <p>{user.birthday.toLocaleDateString().toString()}</p>
            </div>
            <div>
              <p className="font-medium">Joined</p>
              <p>{user.creationDate.toLocaleString().toString()}</p>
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
