import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import type { EventInfoModel, TicketModel } from "@/types/models";

// type TicketInfo = {
//   id: string;
//   eventName: string;
//   eventDate: string;
// };
//
type Props = {
  selectedEvent: EventInfoModel | null;
  tickets: TicketModel[];
};

export function RightSidebarTabs({
  selectedEvent,
  tickets,
}: Props) {
  return (
    <aside className="w-100 border-l bg-card">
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
            <div className="space-y-4">
              <h2 className="text-xl font-bold">
                {selectedEvent.eventName}
              </h2>

              <Separator />

              <div>
                <p className="font-medium">Event Date</p>
                <p>{selectedEvent.eventTimestamp.toString()}</p>
              </div>

              <div>
                <p className="font-medium">Publish Date</p>
                <p>{selectedEvent.publishDate.toString()}</p>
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

              <Button className="w-full">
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

          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="rounded-lg border p-3"
              >
                <div className="font-medium">
                  {ticket.ticketStatus.PAID}
                </div>

                <div className="text-sm text-muted-foreground">
                  {ticket.ticketType.NORMAL}
                </div>

                <div className="text-sm text-muted-foreground">
                  {ticket.purchaseDate.toString()}
                </div>

                <div className="mt-2 text-xs text-muted-foreground">
                  Ticket #{ticket.ticketId}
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

          <div className="space-y-4">
            <div>
              <p className="font-medium">Name</p>
              <p>John Doe</p>
            </div>

            <div>
              <p className="font-medium">Email</p>
              <p>john@example.com</p>
            </div>

            <div>
              <p className="font-medium">Membership</p>
              <p>Standard User</p>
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
