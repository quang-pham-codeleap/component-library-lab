function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans text-slate-900">
      <header className="mb-12 border-b border-slate-200 pb-8">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">🧪</span>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">
            Component <span className="text-blue-600">Workbench</span>
          </h1>
        </div>
        <p className="text-lg text-slate-600 max-w-2xl">
          The collaborative research ground for our component library. Stop
          reinventing the wheel—compare existing patterns and prototype here.
        </p>
      </header>

      <main className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* Research Guidelines Card */}
        <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            📖 Research Protocol
          </h2>
          <ul className="space-y-3 text-slate-600 text-sm">
            <li className="flex gap-2">
              <span className="font-bold text-blue-500 text-base">1.</span>
              Locate a reference (Radix, Headless UI, Aria-Kit).
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-blue-500 text-base">2.</span>
              Create a new research branch.
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-blue-500 text-base">3.</span>
              Build a PoC comparing at least two approaches.
            </li>
          </ul>
        </section>

        {/* Current Active Research Card */}
        <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            🚀 Active Branches
          </h2>
          <div className="bg-slate-50 p-4 rounded-lg border border-dashed border-slate-300 text-center">
            <p className="text-sm text-slate-500 mb-2">
              Check GitHub for active research branches
            </p>
            <a
              href="https://github.com/[YOUR_ORG]/ui-labs/branches"
              target="_blank"
              className="text-xs font-mono text-blue-600 hover:underline"
            >
              view-remote-branches →
            </a>
          </div>
        </section>

        {/* Getting Started Card */}
        <section className="bg-blue-600 p-6 rounded-xl border border-blue-700 shadow-md text-white">
          <h2 className="text-xl font-bold mb-4">Start Researching</h2>
          <p className="text-blue-100 text-sm mb-6">
            Ready to test a new UI pattern? Switch to a new branch and start
            editing <code>src/routes/</code>.
          </p>
          <code className="block bg-blue-900/50 p-3 rounded text-xs mb-4 text-blue-200">
            git checkout -b research/[name]
          </code>
        </section>
      </main>

      <footer className="mt-16 pt-8 border-t border-slate-200 text-slate-400 text-sm">
        Built with Vite + TanStack Router + Tailwind CSS
      </footer>
    </div>
  )
}

export default LandingPage
