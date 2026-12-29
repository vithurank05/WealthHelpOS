
import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({
  children,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-surface p-5',
        className,
      )}
    >
      {children}
    </div>
  )
}
