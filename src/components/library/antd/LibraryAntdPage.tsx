import { Button, Input, DatePicker, Space, Divider } from 'antd'

const LibraryAntdPage = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold text-red-500 mb-2">
          Ant Design Reference
        </h2>
        <p className="text-slate-600">
          Enterprise-level UI patterns and complex components.
        </p>
      </section>

      <div className="grid gap-8 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase">
            Button Types
          </h3>
          <Space>
            <Button type="primary">Primary</Button>
            <Button>Default</Button>
            <Button type="dashed">Dashed</Button>
            <Button type="link">Link</Button>
          </Space>
        </div>

        <Divider />

        <div>
          <h3 className="text-sm font-mono text-slate-400 mb-4 uppercase">
            Complex Inputs
          </h3>
          <Space className="w-full">
            <Input placeholder="Basic input" />
            <DatePicker className="w-full" />
          </Space>
        </div>
      </div>
    </div>
  )
}

export default LibraryAntdPage
