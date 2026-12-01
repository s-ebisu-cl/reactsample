import { db, delay } from '@/lib/mock-db'
import type { Client } from '../types/client'

export async function fetchClients(): Promise<Client[]> {
  await delay()
  return db.clients
}
