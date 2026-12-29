
import { useState } from 'react'

import { Outlet } from 'react-router-dom'

import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { MobileNavigation } from './MobileNavigation'

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen bg-background text-foreground">

      {/* Desktop sidebar */}

      <div className="hidden shrink-0 lg:block">

        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((value) => !value)}
        />

      </div>

      {/* Main application area */}

      <div className="flex min-w-0 flex-1 flex-col">

        {/* Responsive header */}

        <div className="sticky top-0 z-30 flex items-center border-b border-border bg-surface">

          <div className="pl-3 sm:pl-4 lg:hidden">

            <MobileNavigation />

          </div>

          <div className="min-w-0 flex-1">

            <Header />

          </div>

        </div>

        {/* Page content */}

        <main className="mx-auto w-full max-w-400 flex-1 p-3 sm:p-4 md:p-6">

          <Outlet />

        </main>

      </div>

    </div>
  )
}
