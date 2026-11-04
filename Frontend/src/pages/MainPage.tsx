import { EventCard } from "@/components/Card";
import type { EventDto, UserModel, TicketModel } from "@/types/models";
import { useEvents } from "@/hooks/useEvent";
import { userRole, ticketStatus, ticketType } from "@/types/models";
import { SidebarProvider } from "@/components/ui/sidebar";
import { RightSidebarTabs } from "@/components/right-sidebar-tabbed";
import { AppSidebar } from "@/components/app-sidebar";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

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
];

export default function MainPage() {
  const [selectedEvent, setSelectedEvent] = useState<EventDto | null>(null);
  const { events, loading, error } = useEvents();
  const { isAuthenticated, logout } = useAuth();

  const [tickets] = useState<TicketModel[]>(allTickets);
  const handlePurchase = (eventId: string) => {
    console.log("Purchase:", eventId);
  };

  return (
    <>
      <header className="border-b bg-card px-6 p-4">
        <div className="flex justify-end">
          {isAuthenticated ? (
            <button
              onClick={logout}
              className="text-lg font-semibold hover:text-primary"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="text-lg font-semibold hover:text-primary"
            >
              Login
            </Link>
          )}
        </div>
      </header>{" "}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
        }}
      >
        {" "}
        {/* flex min-h-screen flex-col */}
        {/* LEFT SIDE BAR NOTE: the divs are improtant as otherwise empty space exists between card and left sidebar */}
        <div>
          <SidebarProvider>
            <AppSidebar />
          </SidebarProvider>
        </div>
        {/* flex flex-1 overflow-hidden center*/}
        <div className="">
          {/* Main Con tent */}
          <main className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
            {loading && <div className="col-span-full">Loading events...</div>}
            {error && <div className="col-span-full text-red-500">{error}</div>}
            {!loading &&
              !error &&
              events.map((event) => (
                <div
                  key={event.eventId}
                  onClick={() => setSelectedEvent(event)}
                >
                  <EventCard event={event} onPurchase={handlePurchase} />
                </div>
              ))}
          </main>
        </div>
        {/* RIGHT SIDE BAR */}
        <RightSidebarTabs
          selectedEvent={selectedEvent}
          tickets={tickets}
          user={user}
        />
      </div>
      <footer className="border-t bg-card p-4 text-center text-muted-foreground">
        Contact | About | 2026
      </footer>
    </>
  );
}
