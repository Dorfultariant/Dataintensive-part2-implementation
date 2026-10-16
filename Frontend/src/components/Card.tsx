/* Ready card template: https://www.shadcnblocks.com/component/card/card-standard-4 */

import {
  Card,
  CardContent,
} from "../components/ui/card";
import { Button } from "../components/ui/button";

import type { EventDto } from "../types/event";

interface EventCardProps {
  event: EventDto;
  onPurchase?: (eventId: string) => void;
}

export function EventCard({
  event,
  onPurchase,
}: EventCardProps) {
  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <div className="grid grid-cols-2 gap-3">

          {/* Row 1 */}
          <div className="col-span-2">
            <div className="flex h-48 items-center justify-center rounded-md border bg-muted">
            {event.imageUrl ? (
                  <img src={event.imageUrl}/>
            ): <span>Event Image</span>}          
            </div>
          </div>

          {/* Row 2 */}
          <div>
            <label className="text-xs font-medium">
              Event Name
            </label>

            <div className="rounded border p-2">
              {event.eventName}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium">
              Event Date
            </label>

            <div className="rounded border p-2">
              {event.eventDate}
            </div>
          </div>

          {/* Row 3 */}
          <div className="col-span-2">
            <label className="text-xs font-medium">
              Description
            </label>

            <div className="min-h-24 rounded border p-2">
              {event.description}
            </div>
          </div>

          {/* Row 4 */}
          <div>
            <label className="text-xs font-medium">
              Address
            </label>

            <div className="rounded border p-2">
              {event.address}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium">
              Ticket Price
            </label>

            <div className="rounded border p-2">
              €{event.ticketPrice.toFixed(2)}
            </div>
          </div>

          {/* Row 5 */}
          <div>
            <label className="text-xs font-medium">
              Organizer
            </label>

            <div className="rounded border p-2">
              {event.organizer}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium">
              Sale Date
            </label>

            <div className="rounded border p-2">
              {event.saleDate}
            </div>
          </div>

          {/* Row 6 */}
          <div />

          <div className="flex justify-end">
            <Button
              onClick={() =>
                onPurchase?.(event.id)
              }
            >
              Purchase
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
