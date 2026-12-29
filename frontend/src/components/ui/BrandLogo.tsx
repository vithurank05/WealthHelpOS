
import { cn } from '../../utils/cn'

interface BrandLogoProps {
  collapsed?: boolean
  className?: string
}

export function BrandLogo({
  collapsed = false,
  className,
}: BrandLogoProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3',
        collapsed && 'justify-center',
        className,
      )}
    >

      <img
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        alt={collapsed ? 'WealthOS' : ''}
        width={40}
        height={40}
        className="h-10 w-10 shrink-0"
      />

      {!collapsed && (
        <div className="min-w-0">

          <p className="text-xl font-bold tracking-tight">
            Wealth
            <span className="text-primary">OS</span>
          </p>

          <p className="whitespace-nowrap text-[10px] font-medium uppercase tracking-wider text-muted">
            Financial Intelligence
          </p>

        </div>
      )}

    </div>
  )
}
