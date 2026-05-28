import { createFileRoute, Navigate } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/errors/$error')({
  component: RouteComponent,
})

// eslint-disable-next-line react-refresh/only-export-components
function RouteComponent() {
  const { error } = Route.useParams()

  const errorMap: Record<string, '/401' | '/403' | '/404' | '/500' | '/503'> = {
    unauthorized: '/401',
    forbidden: '/403',
    'not-found': '/404',
    'internal-server-error': '/500',
    'maintenance-error': '/503',
  }

  return <Navigate to={errorMap[error] ?? '/404'} />
}
