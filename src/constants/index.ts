import { Home, MousePointer2 } from 'lucide-react'

export const NAV_ITEMS = [
  { label: 'Dashboard', to: '/', icon: Home },
  { type: 'header', label: 'Sidebar Research' },
  {
    label: 'Tree vs Sidebar View',
    to: '/researches/tree',
    icon: MousePointer2,
  },
]
