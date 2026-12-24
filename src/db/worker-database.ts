// Node uses getPgPoolConfig. A Workers build must supply its binding adapter.
export function workerDatabaseUrl(): string {
  throw new Error("Missing Cloudflare database adapter.");
}
