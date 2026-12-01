import { apiRequest } from '@/lib/api-client'
import type { CaseInput, CaseItem } from '../types/case'

// このファイルは「APIとの通信」だけを担当する。
// サーバー側は server/（Express + Postgres）。エンドポイントを替えても
// 呼び出し側（use-cases.ts のフック）は無変更で済む。

export function fetchCases(): Promise<CaseItem[]> {
  return apiRequest<CaseItem[]>('/cases')
}

export function fetchCase(id: string): Promise<CaseItem> {
  return apiRequest<CaseItem>(`/cases/${id}`)
}

export function createCase(input: CaseInput): Promise<CaseItem> {
  return apiRequest<CaseItem>('/cases', { method: 'POST', body: JSON.stringify(input) })
}

export function updateCase(id: string, input: CaseInput): Promise<CaseItem> {
  return apiRequest<CaseItem>(`/cases/${id}`, { method: 'PUT', body: JSON.stringify(input) })
}

export async function deleteCase(id: string): Promise<void> {
  await apiRequest<void>(`/cases/${id}`, { method: 'DELETE' })
}
