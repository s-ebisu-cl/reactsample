import { EmptyState, ErrorState, LoadingState, PageHeader } from '@/components/feedback'
import { useClients } from '@/features/clients'
import { ClientTable } from '@/features/clients/components/client-table'

export function ClientListRoute() {
  const { data: clients, isLoading, isError } = useClients()

  if (isLoading) return <LoadingState />
  if (isError || !clients) return <ErrorState message="取引先の取得に失敗しました" />

  return (
    <>
      <PageHeader title="取引先一覧" />
      {clients.length === 0 ? <EmptyState message="取引先がありません" /> : <ClientTable clients={clients} />}
    </>
  )
}
