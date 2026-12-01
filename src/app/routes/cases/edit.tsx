import { useNavigate, useParams } from 'react-router-dom'
import { ErrorState, LoadingState, PageHeader } from '@/components/feedback'
import { useCase, useUpdateCase } from '@/features/cases'
import { CaseForm, toCaseInput } from '@/features/cases/components/case-form'

export function CaseEditRoute() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const { data: caseItem, isLoading, isError } = useCase(id)
  const updateCase = useUpdateCase(id)

  if (isLoading) return <LoadingState />
  if (isError || !caseItem) return <ErrorState message="案件が見つかりません" />

  return (
    <>
      <PageHeader title="案件の編集" />
      <CaseForm
        initial={caseItem}
        submitting={updateCase.isPending}
        onCancel={() => navigate(`/cases/${id}`)}
        onSubmit={(values) => {
          updateCase.mutate(toCaseInput(values), {
            onSuccess: () => navigate(`/cases/${id}`),
          })
        }}
      />
    </>
  )
}
