import { Outlet } from '@tanstack/react-router'

function LibraryLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-8 py-6">
        <h1 className="text-2xl font-bold text-slate-900">
          Reference Libraries
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Explore established design systems to inform our own component
          architecture.
        </p>
      </header>

      <div className="p-8 max-w-7xl mx-auto">
        <Outlet />
      </div>
    </div>
  )
}

export default LibraryLayout
