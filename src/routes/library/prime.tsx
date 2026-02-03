import LibraryPrimePage from '@/components/library/prime/LibraryPrimePage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/library/prime')({
  component: RouteComponent,
})

function RouteComponent() {
  return <LibraryPrimePage />
}
