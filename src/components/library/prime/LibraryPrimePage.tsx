import { useState } from 'react'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Knob } from 'primereact/knob'

const LibraryPrimePage = () => {
  const [knobValue, setKnobValue] = useState(60)

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold text-emerald-600 mb-2">
          PrimeReact Reference
        </h2>
        <p className="text-slate-600">
          Exploring PrimeUI's rich component set and utility-first approach.
        </p>
      </section>

      <div className="grid gap-8 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
        {/* Buttons Section */}
        <div>
          <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase">
            Severities & Shapes
          </h3>
          <div className="flex flex-wrap gap-3">
            <Button label="Primary" />
            <Button label="Secondary" severity="secondary" />
            <Button label="Success" severity="success" rounded />
            <Button label="Danger" severity="danger" outlined />
          </div>
        </div>

        {/* Form Elements */}
        <div>
          <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase">
            Inputs
          </h3>
          <div className="flex flex-col gap-4 max-w-sm">
            <span className="p-float-label">
              <InputText id="username" className="w-full" />
              <label htmlFor="username">Username (Floating Label)</label>
            </span>
          </div>
        </div>

        {/* Unique Prime Components */}
        <div>
          <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase">
            Specialized UI (Knob)
          </h3>
          <div className="flex justify-center p-4 bg-slate-50 rounded-lg">
            <Knob
              value={knobValue}
              onChange={(e) => setKnobValue(e.value)}
              valueColor="#10b981"
              rangeColor="#ecfdf5"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default LibraryPrimePage
