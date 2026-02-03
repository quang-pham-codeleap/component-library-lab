import Page from '@/researches/tree/TreePage'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/researches/tree')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Page />
}
