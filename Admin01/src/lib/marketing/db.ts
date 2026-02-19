/**
 * Marketing Module - Database Pool
 * Shared PostgreSQL connection for all marketing modules
 */
import { Pool } from 'pg'

let pool: Pool | null = null

export function getPool(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL || 'postgresql://robotix:robotix@localhost:5432/robotixfunnel',
      ssl: false,
      max: 5,
      idleTimeoutMillis: 30000,
    })
  }
  return pool
}

export const GROQ_API_KEY = ''
