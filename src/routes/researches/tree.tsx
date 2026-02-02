import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/researches/tree')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/researches/tree"!</div>
}
