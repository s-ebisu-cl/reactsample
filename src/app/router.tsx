import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './layout'
import { DashboardRoute } from './routes/dashboard'
import { CaseListRoute } from './routes/cases/list'
import { CaseDetailRoute } from './routes/cases/detail'
import { CaseNewRoute } from './routes/cases/new'
import { CaseEditRoute } from './routes/cases/edit'
import { ClientListRoute } from './routes/clients/list'
import { ErrorState } from '@/components/feedback'

// ルーティング定義は app/router.tsx に集約する
// basename はビルド時の BASE_URL（通常は '/'、GitHub Pages では '/reactsample/'）に合わせる
export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <AppLayout />,
      children: [
        { index: true, element: <DashboardRoute /> },
        { path: 'cases', element: <CaseListRoute /> },
        { path: 'cases/new', element: <CaseNewRoute /> },
        { path: 'cases/:id', element: <CaseDetailRoute /> },
        { path: 'cases/:id/edit', element: <CaseEditRoute /> },
        { path: 'clients', element: <ClientListRoute /> },
        { path: '*', element: <ErrorState message="ページが見つかりません" /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
)
