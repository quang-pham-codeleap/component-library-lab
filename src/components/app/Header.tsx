import { Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import {
  Home,
  Menu,
  X,
  Beaker,
  MousePointer2,
} from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/', icon: Home },
  { type: 'header', label: 'Sidebar Research' },
  { label: 'Tree vs Sidebar View', to: '/research/tree', icon: MousePointer2 },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const renderNavItem = useMemo(() => {
    return NAV_ITEMS.map((item, index) => {
      if (item.type === 'header') {
        return (
          <div key={`header-${index}`} className="pt-4 pb-2 px-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
              {item.label}
            </p>
          </div>
        )
      }

      const Icon = item.icon
      return (
        <Link
          key={item.to}
          to={item.to}
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors text-slate-300 group"
          activeProps={{
            className:
              'flex items-center gap-3 p-3 rounded-lg bg-cyan-950/40 text-cyan-400 border border-cyan-800/30 transition-colors',
          }}
        >
          {Icon && (
            <Icon
              size={18}
              className="group-hover:scale-110 transition-transform"
            />
          )}
          <span className="font-medium text-sm">{item.label}</span>
        </Link>
      )
    })
  }, [])

  return (
    <>
      <header className="p-4 flex items-center bg-slate-900 text-white shadow-lg border-b border-slate-700">
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-300 hover:text-white"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        <div className="ml-4 flex items-center gap-2">
          <Beaker size={20} className="text-cyan-400" />
          <h1 className="text-lg font-bold tracking-tight text-white">
            <Link to="/" className="hover:text-cyan-400 transition-colors">
              Component Library{' '}
              <span className="text-cyan-400 font-light text-slate-400">
                Lab
              </span>
            </Link>
          </h1>
        </div>
      </header>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-80 bg-slate-900 text-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <div className="flex items-center gap-2 text-cyan-400">
            <Beaker size={24} />
            <h2 className="text-xl font-bold tracking-tight text-white">
              Lab Explorer
            </h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto space-y-1">
          {renderNavItem}
        </nav>

        <div className="p-4 border-t border-slate-800 text-[10px] text-slate-500 text-center uppercase tracking-widest">
          Developer Sandbox Mode
        </div>
      </aside>
    </>
  )
}
