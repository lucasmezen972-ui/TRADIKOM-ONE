import { getCloudflareContext } from "@opennextjs/cloudflare";

export function workerDatabaseUrl(): string {
  const { env } = getCloudflareContext();
  const binding = (env as unknown as { HYPERDRIVE?: { connectionString: string } }).HYPERDRIVE;
  if (!binding?.connectionString) throw new Error("Missing Hyperdrive binding.");
  return binding.connectionString;
}
