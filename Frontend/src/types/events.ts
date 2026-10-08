/* Each card should show these */
export interface EventDto {
  id: string;
  imageUrl?: string;

  eventName: string;
  eventDate: string;
  description: string;

  address: string;
  ticketPrice: number;

  organizer: string;
  saleDate: string;
}
