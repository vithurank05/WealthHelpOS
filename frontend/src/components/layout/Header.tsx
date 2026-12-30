
import { Moon, Sun, CircleUserRound } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useThemeStore } from '../../stores/themeStore'
import { navigation } from '../../constants/navigation'

export function Header() {
  const location = useLocation()

  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore(
    (state) => state.toggleTheme,
  )

  const currentPage =
    navigation.find(
      (item) => item.path === location.pathname,
    )?.label ?? 'WealthHelpOS'

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-border bg-surface px-6">

      <div>
        <h2 className="text-lg font-semibold">
          {currentPage}
        </h2>

        <p className="text-xs text-muted">
          Financial Intelligence Platform
        </p>
      </div>

      <div className="flex items-center gap-3">

        <button
          onClick={toggleTheme}
          aria-label="Toggle colour theme"
          className="rounded-lg border border-border p-2.5 text-muted transition-colors hover:text-primary"
        >
          {theme === 'dark' ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
        </button>

        <div className="mx-1 h-8 w-px bg-border" />

        <div className="flex items-center gap-3">
          <CircleUserRound
            size={32}
            className="text-muted"
          />

          <div className="hidden sm:block">
            <p className="text-sm font-medium">
              Demo Account
            </p>
            <p className="text-xs text-muted">
              Personal workspace
            </p>
          </div>
        </div>

      </div>
    </header>
  )
}
