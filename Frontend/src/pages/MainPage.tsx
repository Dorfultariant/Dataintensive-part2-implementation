import { EventCard } from "@/components/Card";
import type { UserModel, EventInfoModel, TicketModel } from "@/types/models";
import { userRole, ticketStatus, ticketType } from "@/types/models";
import { SidebarProvider } from "@/components/ui/sidebar"
import { RightSidebarTabs } from "@/components/right-sidebar-tabbed";
import { AppSidebar } from "@/components/app-sidebar"
import { useState } from "react";
import { Link } from "react-router-dom";

const user: UserModel = {
  userId: "U01",
  email: "korppi@honka.com",
  fullName: "Korppi Kuningas",
  birthday: new Date("2000-01-01"),
  phoneNumber: "01045020",
  creationDate: new Date("2026-10-10"),
  role: userRole,
  homeRegionId: "R01",
};

const events: EventInfoModel[] = [
  {
    eventId: "1",
    eventName: "Korpironki",
    description: "Outdoor forest festival",
    eventTimestamp: new Date("2026-12-15"),
    publishDate: new Date("2026-10-15"),
    maxVipTickets: 20,
    availableVipTickets: 20,
    maxNormalTickets: 200,
    availableNormalTickets: 200,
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
    availableVipTickets: 20,
    maxNormalTickets: 200,
    availableNormalTickets: 200,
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
    availableVipTickets: 20,
    maxNormalTickets: 50,
    availableNormalTickets: 200,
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
    availableVipTickets: 20,
    maxNormalTickets: 60,
    availableNormalTickets: 200,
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
        {/* React-router Link */}
        <Link to="/login" className="text-lg font-semibold hover:text-primary">Login</Link>
      </header>
      <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-evenly" }}> {/* flex min-h-screen flex-col */}
        {/* LEFT SIDE BAR NOTE: the divs are improtant as otherwise empty space exists between card and left sidebar */}
        <div>
          <SidebarProvider>
            <AppSidebar />
          </SidebarProvider >
        </div>
        {/* flex flex-1 overflow-hidden center*/}
        <div className="">
          {/* Main Con tent */}
          <main className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 p-6"> {/*flex-1 overflow-y-auto p-6*/}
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
        <RightSidebarTabs selectedEvent={selectedEvent} tickets={tickets} user={user} />
      </div >
      < footer className="border-t bg-card p-4 text-center text-muted-foreground" >
        Contact | About | 2026
      </footer >
    </>
  );

}
