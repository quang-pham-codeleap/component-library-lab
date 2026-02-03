import { SidebarProvider } from '@/components/library/shadcn/sidebar'
import TreeSidebar from './TreeSidebar'
import SimpleCollapsibleSidebar from './SimpleCollapsibleSidebar'
import IndentationCollapsibleSidebar from './IndentationCollapsibleSidebar'

const mode = 'tree-sidebar'

function Page() {
  const sidebarMap = {
    'indentation-collapsible-sidebar': <IndentationCollapsibleSidebar />,
    'simple-collapsible-sidebar': <SimpleCollapsibleSidebar />,
    'tree-sidebar': <TreeSidebar />,
  }

  return <SidebarProvider>{sidebarMap[mode]}</SidebarProvider>
}

export default Page
