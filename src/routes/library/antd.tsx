import LibraryAntdPage from '@/components/library/antd/LibraryAntdPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/library/antd')({
  component: RouteComponent,
})

function RouteComponent() {
  return <LibraryAntdPage />
}
