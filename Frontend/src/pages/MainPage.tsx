import { EventCard } from "@/components/Card";
import { useEffect } from "react";
import type { EventDto, UserModel, TicketModel } from "@/types/models";
import { useEvents } from "@/hooks/useEvent";
import { userRole, ticketStatus, ticketType } from "@/types/models";
import { SidebarProvider } from "@/components/ui/sidebar";
import { RightSidebarTabs } from "@/components/right-sidebar-tabbed";
import { AppSidebar } from "@/components/app-sidebar";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useUpdateProfile } from "@/hooks/useUpdateProfile";

export default function MainPage() {
  const [selectedEvent, setSelectedEvent] = useState<EventDto | null>(null);
  const { events, loading, error } = useEvents();
  const { isAuthenticated, logout } = useAuth();

  // Fetch the user info from backend
  const [user, setUser] = useState<UserModel | null>(null);
  const { fetchProfile } = useUpdateProfile();
  useEffect(() => {
    async function loadProfile() {
      try {
        const profile = await fetchProfile();
        setUser(profile);
      } catch (err) {
        console.error("Unable to load profile", err);
        setUser(null);
      }
    }
    if (isAuthenticated) {
      loadProfile();
    } else {
      setUser(null);
    }
  }, [isAuthenticated]);

  const [tickets] = useState<TicketModel[] | null>(null);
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
