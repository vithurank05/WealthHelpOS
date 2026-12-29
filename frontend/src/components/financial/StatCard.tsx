
import {
  ArrowUpRight,
  ArrowDownRight,
  type LucideIcon,
} from 'lucide-react'

import { Card } from '../ui/Card'
import { cn } from '../../utils/cn'
import type { FinancialMetric } from '../../types/financial'

import {
  formatCurrency,
  formatPercentage,
} from '../../utils/formatters'

interface StatCardProps {
  metric: FinancialMetric
  icon: LucideIcon
}

export function StatCard({
  metric,
  icon: Icon,
}: StatCardProps) {
  const ChangeIcon =
    metric.change >= 0
      ? ArrowUpRight
      : ArrowDownRight

  return (
    <Card className="transition-colors hover:border-primary/40">

      <div className="flex items-center justify-between">

        <p className="text-sm font-medium text-muted">
          {metric.label}
        </p>

        <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
          <Icon size={19} />
        </div>

      </div>

      <h3 className="mt-4 font-mono text-2xl font-semibold tracking-tight">
        {formatCurrency(metric.value)}
      </h3>

      <div className="mt-3 flex flex-wrap items-center gap-2">

        <span
          className={cn(
            'flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium',
            metric.favorable
              ? 'bg-positive/10 text-positive'
              : 'bg-negative/10 text-negative',
          )}
        >
          <ChangeIcon size={14} />
          {formatPercentage(metric.change)}
        </span>

        <span className="text-xs text-muted">
          {metric.period}
        </span>

      </div>

    </Card>
  )
}
