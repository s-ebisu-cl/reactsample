// cases feature の公開API。
// 他の feature や app 層は、この index.ts が公開するものだけを import する。
// 内部実装（api/cases-api.ts の生関数など）への直接 import はしない。
export { useCases, useCase, useCreateCase, useUpdateCase, useDeleteCase } from './api/use-cases'
export type { CaseItem, CaseInput, CaseStatus, CasePriority } from './types/case'
export { CASE_STATUSES, CASE_PRIORITIES } from './types/case'
