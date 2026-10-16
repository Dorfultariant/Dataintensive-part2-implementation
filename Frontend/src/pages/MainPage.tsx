import { EventCard } from "../components/Card";
import type { EventDto } from "../types/events";

const events: EventDto[] = [
  {
    id: "1",
    eventName: "Rock Festival",
    eventDate: "2026-11-15",
    description:
      "Indoor music festival with multiple bands.",
    address: "Main Arena, Helsinki",
    ticketPrice: 59.99,
    organizer: "Live Events Oy",
    saleDate: "2026-05-01",
  },
  {
    id: "2",
    eventName: "Gaming Expo",
    eventDate: "2026-09-10",
    description:
      "Exhibition featuring game developers and esports.",
    address: "Expo Center, Tampere",
    ticketPrice: 29.99,
    organizer: "Gaming Finland",
    saleDate: "2026-06-01",
  },
{
    id: "3",
    eventName: "Gaming Expo",
    eventDate: "2026-09-10",
    description:
      "Exhibition featuring game developers and esports.",
    address: "Expo Center, Tampere",
    ticketPrice: 29.99,
    organizer: "Gaming Finland",
    saleDate: "2026-06-01",
  },
{
    id: "4",
    eventName: "Gaming Expo",
    eventDate: "2026-09-10",
    description:
      "Exhibition featuring game developers and esports.",
    address: "Expo Center, Tampere",
    ticketPrice: 29.99,
    organizer: "Gaming Finland",
    saleDate: "2026-06-01",
  },
];

export default function MainPage() {
  const handlePurchase = (eventId: string) => {
    console.log("Purchase:", eventId);
  };

  return (
    <div className="flex h-screen flex-col">

      {/* Top Navigation */}
      <header className="border-b p-4">
        Top Navigation
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onPurchase={handlePurchase}
            />
          ))}
        </div>
      </main>

      {/* Bottom Navigation */}
      <footer className="border-t p-4 text-center">
        Contact | About | 2026
      </footer>
    </div>
  );
}
