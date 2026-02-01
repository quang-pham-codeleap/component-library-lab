import { Outlet } from '@tanstack/react-router'

const ResearchesPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="bg-slate-50 border-b border-slate-200 px-8 py-4">
        <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">
          Research Mode / Active Session
        </p>
      </div>

      <div className="p-8">
        <Outlet />
      </div>
    </div>
  )
}

export default ResearchesPage
