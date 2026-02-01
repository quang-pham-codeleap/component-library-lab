import { createFileRoute } from '@tanstack/react-router'
import LandingPage from '@/components/app/LandingPage'

export const Route = createFileRoute('/')({
  component: LandingPage,
})
