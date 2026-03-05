import { ManagedHostingSettings } from '@/researches/Setting'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/researches/test')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ManagedHostingSettings />
}
