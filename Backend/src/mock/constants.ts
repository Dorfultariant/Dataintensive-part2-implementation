export const SeedConfig = {
  seed: 1337,
  regions: 15,
  attendees: 2000,
  organizers: 60,
  locations: 80,
  events: 100,
  maxVipTicketsPerEvent: 10,
  maxNormalTicketsPerEvent: 100,
  insertChunkSize: 250,
  defaultPasswordHash:
    "$argon2id$v=19$m=65536,p=4,t=3$mf0WNbR7mwCR6OdOcnaEmg$U/QrUnZfcnngpwQGheda3gzITv+8JoGblPUXL/5xSMQ",
} as const;
