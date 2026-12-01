import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createCase, deleteCase, fetchCase, fetchCases, updateCase } from './cases-api'
import type { CaseInput } from '../types/case'

// クエリキーは feature 内で一元管理する（文字列の散らかり防止）
export const caseKeys = {
  all: ['cases'] as const,
  detail: (id: string) => ['cases', id] as const,
}

export function useCases() {
  return useQuery({ queryKey: caseKeys.all, queryFn: fetchCases })
}

export function useCase(id: string) {
  return useQuery({ queryKey: caseKeys.detail(id), queryFn: () => fetchCase(id) })
}

export function useCreateCase() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CaseInput) => createCase(input),
    onSuccess: () => {
      // 登録後は一覧キャッシュを無効化して再取得させる
      void queryClient.invalidateQueries({ queryKey: caseKeys.all })
    },
  })
}

export function useUpdateCase(id: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CaseInput) => updateCase(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: caseKeys.all })
      void queryClient.invalidateQueries({ queryKey: caseKeys.detail(id) })
    },
  })
}

export function useDeleteCase() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteCase(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: caseKeys.all })
    },
  })
}
