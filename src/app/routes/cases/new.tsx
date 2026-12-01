import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/feedback'
import { useCreateCase } from '@/features/cases'
import { CaseForm, toCaseInput } from '@/features/cases/components/case-form'

export function CaseNewRoute() {
  const navigate = useNavigate()
  const createCase = useCreateCase()

  return (
    <>
      <PageHeader title="案件の新規登録" />
      <CaseForm
        submitting={createCase.isPending}
        onCancel={() => navigate('/cases')}
        onSubmit={(values) => {
          createCase.mutate(toCaseInput(values), {
            onSuccess: () => navigate('/cases'),
          })
        }}
      />
    </>
  )
}
