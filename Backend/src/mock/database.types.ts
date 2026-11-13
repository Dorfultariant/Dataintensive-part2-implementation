export interface BulkInsertResult {
  insertedRows: number;
}

export interface SeederStatistics {
  users: number;
  organizers: number;
  locations: number;
  regions: number;
  events: number;
  payments: number;
  tickets: number;
}
