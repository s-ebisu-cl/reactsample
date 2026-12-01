import { db, delay } from '@/lib/mock-db'
import type { CaseInput, CaseItem } from '../types/case'

// このファイルは「APIとの通信」だけを担当する。
// 実案件では各関数の中身を fetch / axios に置き換える（呼び出し側は無変更で済む）。

export async function fetchCases(): Promise<CaseItem[]> {
  await delay()
  return [...db.cases].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export async function fetchCase(id: string): Promise<CaseItem> {
  await delay()
  const found = db.cases.find((c) => c.id === id)
  if (!found) throw new Error('案件が見つかりません')
  return found
}

export async function createCase(input: CaseInput): Promise<CaseItem> {
  await delay()
  const created: CaseItem = {
    ...input,
    id: `case-${Date.now()}`,
    updatedAt: new Date().toISOString(),
  }
  db.cases.unshift(created)
  return created
}

export async function updateCase(id: string, input: CaseInput): Promise<CaseItem> {
  await delay()
  const index = db.cases.findIndex((c) => c.id === id)
  if (index === -1) throw new Error('案件が見つかりません')
  const updated: CaseItem = { ...db.cases[index], ...input, updatedAt: new Date().toISOString() }
  db.cases[index] = updated
  return updated
}

export async function deleteCase(id: string): Promise<void> {
  await delay()
  db.cases = db.cases.filter((c) => c.id !== id)
}
