import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema/index.js";
import { config } from "../../config/index.js";

// Connection pool
const queryClient = postgres(config.database.url, {
  max: 20,
  idle_timeout: 30,
  connect_timeout: 10,
});

// Drizzle ORM instance with full schema
export const db = drizzle(queryClient, { schema });

// Raw SQL client for migrations and custom queries
export const sql = queryClient;

// Graceful shutdown
export async function closeDatabase(): Promise<void> {
  await queryClient.end();
}

export type Database = typeof db;
