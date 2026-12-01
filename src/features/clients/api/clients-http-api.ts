import { apiRequest } from '@/lib/api-client'
import type { Client } from '../types/client'

export function fetchClients(): Promise<Client[]> {
  return apiRequest<Client[]>('/clients')
}
