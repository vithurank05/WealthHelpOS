
import {
  Wallet,
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react'

import { motion } from 'framer-motion'

import { StatCard } from '../components/financial/StatCard'
import { PortfolioChart } from '../components/charts/PortfolioChart'
import { SpendingChart } from '../components/charts/SpendingChart'
import { MarketWatchlist } from '../components/financial/MarketWatchlist'
import { RecentTransactions } from '../components/financial/RecentTransactions'
import { financialMetrics } from '../data/mockData'

const metricIcons = [
  Wallet,
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
]

export function Overview() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Financial overview
          </h1>

          <p className="mt-2 text-sm text-muted">
            Monitor your financial health and investment performance.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2">

          <span className="h-2 w-2 rounded-full bg-amber-500" />

          <span className="text-xs font-medium text-muted">
            Demo data · CAD
          </span>

        </div>

      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

        {financialMetrics.map((metric, index) => (
          <StatCard
            key={metric.label}
            metric={metric}
            icon={metricIcons[index]}
          />
        ))}

      </div>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-3">

        <div className="min-w-0 space-y-4 xl:col-span-2">

          <PortfolioChart />

          <RecentTransactions />

        </div>

        <div className="min-w-0 space-y-4">

          <SpendingChart />

          <MarketWatchlist />

        </div>

      </div>

    </motion.section>
  )
}
