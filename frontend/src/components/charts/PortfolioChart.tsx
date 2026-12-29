
import { useState } from 'react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import { Card } from '../ui/Card'
import { portfolioHistory } from '../../data/mockData'
import { cn } from '../../utils/cn'

import {
  formatCurrency,
  formatCompactNumber,
  formatPercentage,
} from '../../utils/formatters'

const periods = ['3M', '6M', '1Y'] as const

type Period = (typeof periods)[number]

export function PortfolioChart() {
  const [period, setPeriod] = useState<Period>('1Y')

  const data =
    period === '3M'
      ? portfolioHistory.slice(-3)
      : period === '6M'
        ? portfolioHistory.slice(-6)
        : portfolioHistory

  const currentValue = data[data.length - 1].value
  const initialValue = data[0].value

  const growth =
    ((currentValue - initialValue) / initialValue) * 100

  return (
    <Card>

      <div className="flex flex-wrap items-start justify-between gap-4">

        <div>
          <h2 className="font-semibold">
            Portfolio performance
          </h2>

          <p className="mt-1 text-sm text-muted">
            Track your investment value over time
          </p>
        </div>

        <div className="flex gap-1 rounded-lg border border-border bg-background p-1">

          {periods.map((item) => (
            <button
              key={item}
              onClick={() => setPeriod(item)}
              aria-pressed={period === item}
              className={cn(
                'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                period === item
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted hover:text-foreground',
              )}
            >
              {item}
            </button>
          ))}

        </div>

      </div>

      <div className="mt-6">

        <p className="font-mono text-3xl font-semibold">
          {formatCurrency(currentValue)}
        </p>

        <p
          className={cn(
            'mt-2 text-sm font-medium',
            growth >= 0
              ? 'text-positive'
              : 'text-negative',
          )}
        >
          {formatPercentage(growth)} over selected period
        </p>

      </div>

      <div className="mt-6 h-72 w-full">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 0,
            }}
          >

            <defs>
              <linearGradient
                id="portfolioGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--app-primary)"
                  stopOpacity={0.3}
                />

                <stop
                  offset="100%"
                  stopColor="var(--app-primary)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="var(--app-border)"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tick={{
                fill: 'var(--app-muted)',
                fontSize: 12,
              }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) =>
                `$${formatCompactNumber(value)}`
              }
              tick={{
                fill: 'var(--app-muted)',
                fontSize: 12,
              }}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--app-surface)',
                border: '1px solid var(--app-border)',
                borderRadius: '10px',
                color: 'var(--app-foreground)',
              }}
              labelStyle={{
                color: 'var(--app-muted)',
              }}
              itemStyle={{
                color: 'var(--app-foreground)',
              }}
              formatter={(value) =>
                formatCurrency(Number(value))
              }
            />

            <Area
              type="monotone"
              dataKey="value"
              name="Portfolio value"
              stroke="var(--app-primary)"
              strokeWidth={2.5}
              fill="url(#portfolioGradient)"
              animationDuration={700}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </Card>
  )
}
