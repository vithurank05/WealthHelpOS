
import { useState } from 'react'

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import { Card } from '../ui/Card'
import { spendingCategories } from '../../data/mockData'
import { formatCurrency } from '../../utils/formatters'
import { cn } from '../../utils/cn'

export function SpendingChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(
    null,
  )

  const total = spendingCategories.reduce(
    (sum, category) => sum + category.value,
    0,
  )

  const activeCategory =
    activeIndex !== null
      ? spendingCategories[activeIndex]
      : null

  return (
    <Card className="min-w-0">

      <div>
        <h2 className="font-semibold">
          Monthly spending
        </h2>

        <p className="mt-1 text-sm text-muted">
          Understand where your money goes
        </p>
      </div>

      <div className="relative mt-4 h-64">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={spendingCategories}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="65%"
              outerRadius="90%"
              paddingAngle={4}
              cornerRadius={5}
              stroke="none"
              animationDuration={700}
              onMouseEnter={(_, index) =>
                setActiveIndex(index)
              }
              onMouseLeave={() =>
                setActiveIndex(null)
              }
            >

              {spendingCategories.map((category, index) => (
                <Cell
                  key={category.name}
                  fill={category.color}
                  opacity={
                    activeIndex === null ||
                    activeIndex === index
                      ? 1
                      : 0.3
                  }
                />
              ))}

            </Pie>

            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--app-surface)',
                border: '1px solid var(--app-border)',
                borderRadius: '10px',
                color: 'var(--app-foreground)',
              }}
              itemStyle={{
                color: 'var(--app-foreground)',
              }}
              formatter={(value) =>
                formatCurrency(Number(value))
              }
            />

          </PieChart>

        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">

          <p className="text-xs text-muted">
            {activeCategory?.name ?? 'Total expenses'}
          </p>

          <p className="mt-1 font-mono text-2xl font-semibold">
            {formatCurrency(activeCategory?.value ?? total)}
          </p>

        </div>

      </div>

      <div className="mt-4 space-y-1">

        {spendingCategories.map((category, index) => {
          const percentage =
            total > 0
              ? (category.value / total) * 100
              : 0

          return (
            <button
              key={category.name}
              onClick={() =>
                setActiveIndex(
                  activeIndex === index ? null : index,
                )
              }
              aria-pressed={activeIndex === index}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg p-2.5 text-sm transition-colors',
                activeIndex === index
                  ? 'bg-background'
                  : 'hover:bg-background',
              )}
            >

              <span
                className="h-3 w-3 shrink-0 rounded-full"
                style={{
                  backgroundColor: category.color,
                }}
              />

              <span className="flex-1 text-left">
                {category.name}
              </span>

              <span className="font-mono text-xs font-medium">
                {formatCurrency(category.value)}
              </span>

              <span className="w-12 text-right font-mono text-xs text-muted">
                {percentage.toFixed(1)}%
              </span>

            </button>
          )
        })}

      </div>

    </Card>
  )
}
