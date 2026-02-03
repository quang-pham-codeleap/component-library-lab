import LibraryMuiPage from '@/components/library/mui/LibraryMuiPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/library/mui')({
  component: RouteComponent,
})

function RouteComponent() {
  return <LibraryMuiPage />
}
