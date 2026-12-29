
import { NavLink } from 'react-router-dom'
import {
  TrendingUp,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'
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
        'sticky top-0 flex h-screen shrink-0 flex-col',
        'border-r border-border bg-surface',
        'transition-all duration-300',
        collapsed ? 'w-20' : 'w-64',
      )}
    >
      <div className="flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <TrendingUp size={22} />
          </div>

          {!collapsed && (
            <span className="text-xl font-bold tracking-tight">
              Wealth<span className="text-primary">OS</span>
            </span>
          )}
        </div>
      </div>

      <div className="px-3">
        {!collapsed && (
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-muted">
            Workspace
          </p>
        )}

        <nav aria-label="Main navigation" className="space-y-1">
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
                    'flex items-center gap-3 rounded-lg px-3 py-3',
                    'text-sm font-medium transition-colors',
                    collapsed && 'justify-center',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted hover:bg-background hover:text-foreground',
                  )
                }
              >
                <Icon size={20} className="shrink-0" />

                {!collapsed && (
                  <span>{item.label}</span>
                )}
              </NavLink>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto border-t border-border p-3">
        <button
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
          className="flex w-full items-center justify-center gap-3 rounded-lg p-3 text-muted transition-colors hover:bg-background hover:text-foreground"
        >
          {collapsed ? (
            <PanelLeftOpen size={20} />
          ) : (
            <>
              <PanelLeftClose size={20} />
              <span className="text-sm">Collapse sidebar</span>
            </>
          )}
        </button>

        {!collapsed && (
          <p className="mt-3 text-center font-mono text-xs text-muted">
            WealthOS v0.1.0
          </p>
        )}
      </div>
    </aside>
  )
}
