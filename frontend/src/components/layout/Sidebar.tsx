
import {
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'

import { NavLink } from 'react-router-dom'
import { BrandLogo } from '../ui/BrandLogo'
import { navigation } from '../../constants/navigation'
import { cn } from '../../utils/cn'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({
  collapsed,
  onToggle,
}: SidebarProps) {
  return (
    <aside
      className={cn(
        'sticky top-0 flex h-screen shrink-0 flex-col border-r border-border bg-surface transition-[width] duration-300',
        collapsed ? 'w-20' : 'w-64',
      )}
    >
      {/* Application branding */}
      <div
        className={cn(
          'flex h-20 shrink-0 items-center border-b border-border',
          collapsed ? 'justify-center px-2' : 'px-5',
        )}
      >
        <BrandLogo collapsed={collapsed} />
      </div>

      {/* Navigation */}
      <nav
        aria-label="Desktop navigation"
        className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
      >
        {!collapsed && (
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Workspace
          </p>
        )}

        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              title={collapsed ? item.label : undefined}
              aria-label={item.label}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg py-3 text-sm font-medium transition-colors',
                  collapsed
                    ? 'justify-center px-2'
                    : 'px-3',
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted hover:bg-background hover:text-foreground',
                )
              }
            >
              <Icon className="h-5 w-5 shrink-0" />

              {!collapsed && (
                <span className="whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Sidebar footer */}
      <div className="shrink-0 border-t border-border p-3">
        <button
          type="button"
          onClick={onToggle}
          aria-label={
            collapsed ? 'Expand sidebar' : 'Collapse sidebar'
          }
          aria-expanded={!collapsed}
          title={
            collapsed ? 'Expand sidebar' : 'Collapse sidebar'
          }
          className={cn(
            'flex w-full items-center gap-3 rounded-lg py-3 text-sm font-medium text-muted transition-colors hover:bg-background hover:text-foreground',
            collapsed
              ? 'justify-center px-2'
              : 'px-3',
          )}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-5 w-5 shrink-0" />
          ) : (
            <PanelLeftClose className="h-5 w-5 shrink-0" />
          )}

          {!collapsed && <span>Collapse sidebar</span>}
        </button>

        {!collapsed && (
          <div className="mt-3 px-3 pb-2">
            <p className="font-mono text-xs font-medium text-muted">
              WealthHelpOS v0.1.0
            </p>

            <p className="mt-1 text-[10px] text-muted">
              Financial Intelligence Platform
            </p>
          </div>
        )}
      </div>
    </aside>
  )
}
