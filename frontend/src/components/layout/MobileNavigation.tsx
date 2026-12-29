
import { useRef } from 'react'

import {
  Menu,
  X,
  Wallet,
} from 'lucide-react'

import { NavLink } from 'react-router-dom'

import { navigation } from '../../constants/navigation'
import { cn } from '../../utils/cn'

export function MobileNavigation() {
  const dialogRef = useRef<HTMLDialogElement>(null)

  function openMenu() {
    dialogRef.current?.showModal()
  }

  function closeMenu() {
    dialogRef.current?.close()
  }

  return (
    <div className="lg:hidden">

      <button
        type="button"
        onClick={openMenu}
        aria-label="Open navigation menu"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface transition-colors hover:bg-background"
      >
        <Menu className="h-5 w-5" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Mobile navigation"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeMenu()
          }
        }}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-[85vw] overflow-hidden border-r border-border bg-surface p-0 text-foreground backdrop:bg-black/60 backdrop:backdrop-blur-sm"
      >

        <div className="flex h-full flex-col">

          <div className="flex items-center justify-between border-b border-border p-5">

            <div className="flex items-center gap-3">

              <div className="rounded-xl bg-primary/10 p-2">
                <Wallet className="h-6 w-6 text-primary" />
              </div>

              <div>
                <p className="text-lg font-bold tracking-tight">
                  WealthOS
                </p>

                <p className="text-xs text-muted">
                  Financial intelligence
                </p>
              </div>

            </div>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="rounded-lg p-2 text-muted transition-colors hover:bg-background hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

          </div>

          <nav
            aria-label="Mobile menu"
            className="flex-1 space-y-1 overflow-y-auto p-4"
          >

            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-muted hover:bg-background hover:text-foreground',
                    )
                  }
                >

                  <Icon className="h-5 w-5 shrink-0" />

                  <span>{item.label}</span>

                </NavLink>
              )
            })}

          </nav>

          <div className="border-t border-border p-5">

            <p className="text-xs font-medium text-muted">
              WealthOS v0.1.0
            </p>

            <p className="mt-1 text-xs text-muted">
              Financial Intelligence Platform
            </p>

          </div>

        </div>

      </dialog>

    </div>
  )
}
