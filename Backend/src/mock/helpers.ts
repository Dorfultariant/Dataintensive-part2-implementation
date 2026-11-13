import crypto from "crypto";

export function uuid(): string {
  return crypto.randomUUID();
}

export function randomElement<T>(items: T[]): T {
  if (items.length === 0) {
    throw new Error("randomElement(): empty array");
  }

  return items[Math.floor(Math.random() * items.length)];
}

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function chunkArray<T>(items: T[], chunkSize: number): T[][] {
  const chunks: T[][] = [];

  for (let i = 0; i < items.length; i += chunkSize) {
    chunks.push(items.slice(i, i + chunkSize));
  }

  return chunks;
}

export async function processInChunks<T>(
  items: T[],
  chunkSize: number,
  processor: (chunk: T[]) => Promise<void>,
): Promise<void> {
  const chunks = chunkArray(items, chunkSize);

  for (const chunk of chunks) {
    await processor(chunk);
  }
}

export function formatAddress(
  street: string,
  postalcode: string,
  city: string,
  country: string,
): string {
  return `${street}, ${postalcode} ${city}, ${country}`;
}
