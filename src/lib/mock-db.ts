// 本来はバックエンドAPIが持つデータを、サンプル用にインメモリで再現する層。
// 実案件では features/*/api の中身を fetch / axios のHTTP呼び出しに差し替える。
// （bulletproof-react 本家では MSW でAPIをモックする構成も紹介されている）

import type { CaseItem } from '@/features/cases/types/case'
import type { Client } from '@/features/clients/types/client'

const LATENCY_MS = 300

export function delay(ms: number = LATENCY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const db: { cases: CaseItem[]; clients: Client[] } = {
  cases: [
    {
      id: 'case-1',
      title: '見積書の作成・送付',
      clientName: 'サンプル商事',
      assignee: '田中',
      status: '進行中',
      priority: '高',
      dueDate: '2026-12-11',
      amount: 450000,
      notes: '先方担当者へ送付後、電話でフォローする。',
      updatedAt: '2026-11-28T10:00:00+09:00',
    },
    {
      id: 'case-2',
      title: '月次報告書の提出',
      clientName: '社内',
      assignee: '佐藤',
      status: '未着手',
      priority: '中',
      dueDate: '2026-12-20',
      amount: null,
      notes: '',
      updatedAt: '2026-11-25T09:30:00+09:00',
    },
    {
      id: 'case-3',
      title: '契約更新の手続き',
      clientName: 'サンプル工業',
      assignee: '鈴木',
      status: '保留',
      priority: '中',
      dueDate: '2026-12-25',
      amount: 1200000,
      notes: '条件面の社内承認待ち。',
      updatedAt: '2026-11-20T15:00:00+09:00',
    },
    {
      id: 'case-4',
      title: '納品物の検収対応',
      clientName: 'サンプル物流',
      assignee: '田中',
      status: '完了',
      priority: '低',
      dueDate: '2026-11-04',
      amount: 280000,
      notes: '',
      updatedAt: '2026-11-04T17:00:00+09:00',
    },
    {
      id: 'case-5',
      title: '定例会議の日程調整',
      clientName: '社内',
      assignee: '佐藤',
      status: '進行中',
      priority: '低',
      dueDate: '2026-12-05',
      amount: null,
      notes: '候補日を3つ提示済み。',
      updatedAt: '2026-11-29T11:00:00+09:00',
    },
    {
      id: 'case-6',
      title: '請求書発行と入金確認',
      clientName: 'サンプル商事',
      assignee: '鈴木',
      status: '未着手',
      priority: '高',
      dueDate: '2026-12-15',
      amount: 680000,
      notes: '',
      updatedAt: '2026-11-27T13:00:00+09:00',
    },
    {
      id: 'case-7',
      title: '保守契約の見積依頼対応',
      clientName: 'サンプル物流',
      assignee: '田中',
      status: '進行中',
      priority: '中',
      dueDate: '2026-12-18',
      amount: 320000,
      notes: '',
      updatedAt: '2026-11-26T10:30:00+09:00',
    },
    {
      id: 'case-8',
      title: '年次棚卸の立会い',
      clientName: 'サンプル工業',
      assignee: '佐藤',
      status: '未着手',
      priority: '低',
      dueDate: '2026-12-28',
      amount: null,
      notes: '',
      updatedAt: '2026-11-24T16:00:00+09:00',
    },
  ],
  clients: [
    { id: 'client-1', name: 'サンプル商事', industry: '卸売', contactPerson: '山田', phone: '03-0000-0001' },
    { id: 'client-2', name: 'サンプル工業', industry: '製造', contactPerson: '高橋', phone: '06-0000-0002' },
    { id: 'client-3', name: 'サンプル物流', industry: '物流', contactPerson: '伊藤', phone: '052-000-0003' },
  ],
}
