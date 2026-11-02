import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

import type { EventInfoModel, TicketModel, UserModel } from "@/types/models";

// type TicketInfo = {
//   id: string;
//   eventName: string;
//   eventDate: string;
// };
//
type Props = {
  selectedEvent: EventInfoModel | null;
  tickets: TicketModel[];
  user: UserModel;
};

export function RightSidebarTabs({
  selectedEvent,
  tickets,
  user,
}: Props) {
  const [ticketType, setTicketType] = useState<string>("NORMAL");

  return (
    <aside className="w-96 shrink-0 border-l bg-card">
      <Tabs
        defaultValue="event"
        className="flex h-full flex-col"
      >
        <TabsList className="mx-4 mt-4 grid grid-cols-3">
          <TabsTrigger value="event">Event</TabsTrigger>
          <TabsTrigger value="tickets">Tickets</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent
          value="event"
          className="flex-1 overflow-y-auto p-4"
        >
          {selectedEvent ? (
            <div className="space-y-4 text-left">
              <h2 className="text-xl font-bold">
                {selectedEvent.eventName}
              </h2>
              <Separator />
              <div>
                <p className="font-medium">Event Date</p>
                <p>{selectedEvent.eventTimestamp.toLocaleString().toString()}</p>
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
                <p className="font-medium">TICKET TYPE</p>
                <select value={ticketType} onChange={(e) => setTicketType(e.target.value)} className="w-full rounded border p-2">
                  <option value="NORMAL">Normal Ticket</option>
                  <option value="VIP">VIP Ticket</option>
                </select>
              </div>
              <Button onClick={() => console.log(selectedEvent.eventId, ticketType)} className="w-full">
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
          value="tickets"
          className="flex-1 overflow-y-auto p-4"
        >
          <h2 className="mb-4 text-lg font-semibold">
            My Tickets
          </h2>
          <div className="space-y-3 text-left">
            {tickets.map((ticket) => (
              <div
                key={ticket.ticketId}
                className="rounded-lg border p-3"
              >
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
            {tickets.length === 0 && (
              <p className="text-muted-foreground">
                No tickets purchased.
              </p>
            )}
          </div>
        </TabsContent>
        <TabsContent
          value="profile"
          className="flex-1 overflow-y-auto p-4"
        >
          <h2 className="mb-4 text-lg font-semibold">
            Profile
          </h2>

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
            <Button
              variant="outline"
              className="w-full"
            >
              Edit Profile
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </aside>
  );
}
