import { Outlet } from 'react-router-dom'

import { AppSidebar } from '@/components/layout/AppSidebar'
import { AppTopbar } from '@/components/layout/AppTopbar'

export const AppLayout = () => {
  return (
    <div className="app-shell">
      <AppTopbar />
      <div className="app-body">
        <AppSidebar />
        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
