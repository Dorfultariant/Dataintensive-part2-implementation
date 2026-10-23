import { EventCard } from "@/components/Card";
import type { EventInfoModel, TicketModel } from "@/types/models";
import { ticketStatus, ticketType } from "@/types/models";
import { SidebarProvider } from "@/components/ui/sidebar"
import { RightSidebarTabs } from "@/components/right-sidebar-tabbed";
import { AppSidebar } from "@/components/app-sidebar"
import { useState } from "react";

const events: EventInfoModel[] = [
  {
    eventId: "1",
    eventName: "Korpironki",
    description: "Outdoor forest festival",
    eventTimestamp: new Date("2026-12-15"),
    publishDate: new Date("2026-10-15"),
    maxVipTickets: 20,
    maxNormalTickets: 200,
    vipPrice: 49.99,
    normalPrice: 19.99,
    address: "Korpikatu 2",
    organizerName: "Korppi Events Oy"
  },
  {
    eventId: "2",
    eventName: "Elonkorjuu",
    description: "Harvesting and other Autumn todos",
    eventTimestamp: new Date("2027-10-25"),
    publishDate: new Date("2027-06-05"),
    maxVipTickets: 10,
    maxNormalTickets: 200,
    vipPrice: 19.99,
    normalPrice: 9.99,
    address: "Kärripolku 2",
    organizerName: "Urakka Finland"
  },
  {
    eventId: "3",
    eventName: "Hellracers",
    description: "Racing with cheap and fast cars on dirt roads",
    eventTimestamp: new Date("2027-01-15"),
    publishDate: new Date("2026-12-05"),
    maxVipTickets: 40,
    maxNormalTickets: 50,
    vipPrice: 99.99,
    normalPrice: 79.99,
    address: "Ralliraita 666",
    organizerName: "Racers Of Finland"
  },
  {
    eventId: "4",
    eventName: "Ruismessut",
    description: "Rye in different forms from porridge to whiskey. VIP includes tasting set of Whiskeys from different countries.",
    eventTimestamp: new Date("2027-03-02"),
    publishDate: new Date("2026-11-11"),
    maxVipTickets: 30,
    maxNormalTickets: 60,
    vipPrice: 99.99,
    normalPrice: 79.99,
    address: "Ralliraita 666",
    organizerName: "Racers Of Finland"
  },
];

const allTickets: TicketModel[] = [
  {
    ticketId: "T1",
    ticketStatus: ticketStatus,
    ticketType: ticketType,
    purchaseDate: new Date("2026-10-10"),
    fkUserId: "U1",
    fkEventId: "1",
    fkPaymentId: "P1",
  },
]


export default function MainPage() {
  const [selectedEvent, setSelectedEvent] = useState<EventInfoModel | null>(null);
  const [tickets] = useState<TicketModel[]>(allTickets);
  const handlePurchase = (eventId: string) => {
    console.log("Purchase:", eventId);
  };

  return (
    <>
      <header className="border-b bg-card px-6 p-4">
        Top Navigation
      </header>

      <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-evenly" }}> {/* flex min-h-screen flex-col */}
        {/* LEFT SIDE BAR */}
        <div>
          <SidebarProvider>
            <AppSidebar />
          </SidebarProvider >
        </div>

        {/* flex flex-1 overflow-hidden center*/}
        <div className="">
          {/* Main Content */}
          <main className=""> {/*flex-1 overflow-y-auto p-6*/}
            {events.map((event) => (
              <div key={event.eventId} onClick={() => setSelectedEvent(event)}>
                <EventCard
                  event={event}
                  onPurchase={handlePurchase}
                />
              </div>
            ))}
          </main>
        </div>

        {/* RIGHT SIDE BAR */}
        <RightSidebarTabs selectedEvent={selectedEvent} tickets={tickets} />
      </div >
      < footer className="border-t bg-card p-4 text-center text-muted-foreground" >
        Contact | About | 2026
      </footer >
    </>
  );

}
