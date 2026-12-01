import { env } from '@/config/env'
import * as httpApi from './clients-http-api'
import * as localApi from './clients-local-api'

// VITE_DATA_MODE で http / local（ブラウザ内蔵 Postgres）を切り替える
const impl = env.dataMode === 'local' ? localApi : httpApi

export const fetchClients = impl.fetchClients
