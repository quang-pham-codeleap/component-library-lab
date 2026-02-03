import { Home, Layers, MousePointer2 } from 'lucide-react'

export const NAV_ITEMS = [
  { label: 'Dashboard', to: '/', icon: Home },
  { type: 'header', label: 'Reference Libraries' },
  { label: 'Material UI (MUI)', to: '/library/mui', icon: Layers },
  { label: 'Ant Design (AntD)', to: '/library/antd', icon: Layers },
  { label: 'Prime (PrimeReact)', to: '/library/prime', icon: Layers },
  { type: 'header', label: 'Component Research' },
  {
    label: 'Select Menus',
    to: '/researches/select-menus',
    icon: MousePointer2,
  },
]
