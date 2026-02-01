import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Home, Menu, X, Beaker } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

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
          <h1 className="text-lg font-bold tracking-tight">
            <Link to="/" className="hover:text-cyan-400 transition-colors">
              Component Library <span className="text-cyan-400 font-light">Lab</span>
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
            <h2 className="text-xl font-bold tracking-tight text-white">Lab Explorer</h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors mb-2 text-slate-300"
            activeProps={{
              className:
                'flex items-center gap-3 p-3 rounded-lg bg-cyan-900/50 text-cyan-400 border border-cyan-800/50 transition-colors mb-2',
            }}
          >
            <Home size={20} />
            <span className="font-medium">Dashboard</span>
          </Link>
        </nav>
      </aside>
    </>
  )
}