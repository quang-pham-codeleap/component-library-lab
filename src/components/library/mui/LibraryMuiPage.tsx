import { Button, TextField, Slider, Stack } from '@mui/material'

const LibraryMuiPage = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold text-blue-600 mb-2">
          Material UI Reference
        </h2>
        <p className="text-slate-600">
          Testing Material Design patterns and props.
        </p>
      </section>

      <div className="grid gap-8 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase">
            Buttons & Variants
          </h3>
          <Stack direction="row" spacing={2}>
            <Button variant="contained">Contained</Button>
            <Button variant="outlined">Outlined</Button>
            <Button variant="text">Text</Button>
          </Stack>
        </div>

        <div>
          <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase">
            Inputs
          </h3>
          <TextField label="Standard Input" variant="outlined" fullWidth />
        </div>

        <div>
          <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase">
            Continuous Components
          </h3>
          <Slider
            defaultValue={30}
            aria-label="Small"
            valueLabelDisplay="auto"
          />
        </div>
      </div>
    </div>
  )
}

export default LibraryMuiPage
