
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen bg-background text-foreground">

      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((previous) => !previous)}
      />

      <div className="min-w-0 flex-1">
        <Header />

        <main className="mx-auto max-w-400 p-6">
          <Outlet />
        </main>
      </div>

    </div>
  )
}
