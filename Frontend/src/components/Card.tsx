/* Ready card template: https://www.shadcnblocks.com/component/card/card-standard-4 */
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import type { EventDto } from "@/types/models";

interface EventCardProps {
  event: EventDto;
  onPurchase?: (eventId: string) => void;
}

export function EventCard({ event, onPurchase }: EventCardProps) {
  return (
    <Card className="w-full transition-shadow hover:shadow-lg">
      {/* src: https://ui.shadcn.com/docs/components/base/card */}
      <CardContent className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {/* Row 1 */}
          <div className="col-span-2">
            <div className="flex h-48 items-center justify-center border bg-muted">
              {event.imageUrl ? (
                <img src={event.imageUrl} />
              ) : (
                <span>Event Image</span>
              )}
            </div>
          </div>

          {/* Row 2 */}
          <div>
            <label className="text-xs font-medium">Event Name</label>
            <div className="border p-2">{event.eventName}</div>
          </div>

          <div>
            <label className="text-xs font-medium">Event Date</label>
            <div className="border p-2">
              {new Date(event.eventDate).toLocaleString("fi-FI", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              })}{" "}
            </div>
          </div>

          {/* Row 3 */}
          <div className="col-span-2">
            <label className="text-xs font-medium">Description</label>
            <div className="min-h-24 border p-2">{event.description}</div>
          </div>

          {/* Row 4 */}
          <div>
            <label className="text-xs font-medium">Address</label>
            <div className="border p-2 h-full space-y-1">
              <div>
                <strong>Street:</strong> {event.address.street}
              </div>
              <div>
                <strong>Postal Code:</strong> {event.address.postalCode}
              </div>
              <div>
                <strong>City:</strong> {event.address.city}
              </div>
              <div>
                <strong>Country:</strong> {event.address.country}
              </div>
            </div>{" "}
          </div>

          <div className="space-y-2">
            <div>
              <label className="text-xs font-medium">Ticket Prices</label>
              <div className="border p-2">VIP €{event.vipPrice.toFixed(2)}</div>
              <div className="border p-2">
                Normal €{event.normalPrice.toFixed(2)}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium">Available Tickets</label>
              <div className="border p-2">
                VIP {event.availableVipTickets} / {event.maxVipTickets}
              </div>
              <div className="border p-2">
                Normal {event.availableNormalTickets} / {event.maxNormalTickets}
              </div>
            </div>
          </div>

          {/* Row 5 */}
          <div>
            <label className="text-xs font-medium">Organizer</label>
            <div className="border p-2">{event.organizerName}</div>
          </div>
          <div>
            <label className="text-xs font-medium">Sale Begins</label>
            <div className="border p-2">
              {new Date(event.publishDate).toLocaleString("fi-FI", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              })}
            </div>
          </div>

          {/* Row 6 */}
          <div />
          <div className="flex justify-end">
            <Button onClick={() => onPurchase?.(event.eventId)}>
              Purchase
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
