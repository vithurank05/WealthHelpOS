
import {
  Star,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import { Card } from '../ui/Card'
import { watchlist } from '../../data/mockData'
import {
  formatCurrency,
  formatPercentage,
} from '../../utils/formatters'

import { cn } from '../../utils/cn'

export function MarketWatchlist() {
  return (
    <Card className="min-w-0">

      <div className="flex items-center justify-between gap-4">

        <div>
          <h2 className="font-semibold">
            Market watchlist
          </h2>

          <p className="mt-1 text-sm text-muted">
            Track your favourite stocks
          </p>
        </div>

        <div className="rounded-lg bg-primary/10 p-2.5">
          <Star className="h-5 w-5 text-primary" />
        </div>

      </div>

      <div className="mt-5 divide-y divide-border">

        {watchlist.map((stock) => {
          const isPositive = stock.change >= 0

          const TrendIcon = isPositive
            ? TrendingUp
            : TrendingDown

          return (
            <div
              key={stock.symbol}
              className="flex items-center gap-3 py-4"
            >

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background">

                <span className="font-mono text-[10px] font-bold">
                  {stock.symbol}
                </span>

              </div>

              <div className="min-w-0 flex-1">

                <p className="text-sm font-semibold">
                  {stock.symbol}
                </p>

                <p className="mt-1 truncate text-xs text-muted">
                  {stock.name}
                </p>

              </div>

              <div className="shrink-0 text-right">

                <p className="font-mono text-sm font-medium">
                  {formatCurrency(
                    stock.price,
                    stock.currency,
                  )}
                </p>

                <div
                  className={cn(
                    'mt-1 flex items-center justify-end gap-1 text-xs font-medium',
                    isPositive
                      ? 'text-positive'
                      : 'text-negative',
                  )}
                >

                  <TrendIcon className="h-3.5 w-3.5" />

                  {formatPercentage(stock.change)}

                </div>

              </div>

            </div>
          )
        })}

      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">

        <span className="text-xs text-muted">
          Demo market data · USD
        </span>

        <Link
          to="/markets"
          className="flex items-center gap-1 text-xs font-medium text-primary transition-opacity hover:opacity-70"
        >
          View markets

          <ArrowUpRight className="h-3.5 w-3.5" />

        </Link>

      </div>

    </Card>
  )
}
