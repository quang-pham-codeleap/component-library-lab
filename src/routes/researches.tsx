import ResearchesPage from '@/components/researches/ResearchesPage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/researches')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ResearchesPage />
}
