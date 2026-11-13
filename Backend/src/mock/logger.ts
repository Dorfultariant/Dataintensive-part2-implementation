export function logStep(message: string): void {
  console.log(`[${new Date().toISOString()}] ${message}`);
}

export function logSection(title: string): void {
  console.log("");
  console.log("========================================");
  console.log(title);
  console.log("========================================");
}
