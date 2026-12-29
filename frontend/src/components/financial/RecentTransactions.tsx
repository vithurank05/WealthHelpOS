
import {
  Receipt,
  ArrowDownLeft,
  ArrowUpRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import { Card } from '../ui/Card'
import { recentTransactions } from '../../data/mockData'
import {
  formatCurrency,
  formatDate,
} from '../../utils/formatters'

import { cn } from '../../utils/cn'

export function RecentTransactions() {
  return (
    <Card className="min-w-0">

      <div className="flex items-center justify-between gap-4">

        <div>
          <h2 className="font-semibold">
            Recent transactions
          </h2>

          <p className="mt-1 text-sm text-muted">
            Monitor your latest financial activity
          </p>
        </div>

        <div className="rounded-lg bg-primary/10 p-2.5">
          <Receipt className="h-5 w-5 text-primary" />
        </div>

      </div>

      <div className="mt-5 overflow-x-auto">

        <table className="w-full min-w-[600px] text-left text-sm">

          <thead>
            <tr className="border-b border-border text-xs text-muted">

              <th scope="col" className="pb-3 font-medium">
                Transaction
              </th>

              <th scope="col" className="px-3 pb-3 font-medium">
                Category
              </th>

              <th scope="col" className="px-3 pb-3 font-medium">
                Date
              </th>

              <th scope="col" className="pb-3 text-right font-medium">
                Amount
              </th>

            </tr>
          </thead>

          <tbody className="divide-y divide-border">

            {recentTransactions.map((transaction) => {
              const isIncome =
                transaction.type === 'income'

              const TransactionIcon = isIncome
                ? ArrowDownLeft
                : ArrowUpRight

              return (
                <tr
                  key={transaction.id}
                  className="transition-colors hover:bg-background/50"
                >

                  <td className="py-4">

                    <div className="flex items-center gap-3">

                      <div
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                          isIncome
                            ? 'bg-positive/10 text-positive'
                            : 'bg-negative/10 text-negative',
                        )}
                      >
                        <TransactionIcon className="h-5 w-5" />
                      </div>

                      <span className="font-medium">
                        {transaction.description}
                      </span>

                    </div>

                  </td>

                  <td className="px-3 py-4">

                    <span className="whitespace-nowrap rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted">
                      {transaction.category}
                    </span>

                  </td>

                  <td className="whitespace-nowrap px-3 py-4 text-xs text-muted">

                    {formatDate(transaction.date)}

                  </td>

                  <td
                    className={cn(
                      'whitespace-nowrap py-4 text-right font-mono text-sm font-medium',
                      isIncome
                        ? 'text-positive'
                        : 'text-negative',
                    )}
                  >

                    {isIncome ? '+' : '−'}
                    {formatCurrency(
                      Math.abs(transaction.amount),
                    )}

                  </td>

                </tr>
              )
            })}

          </tbody>

        </table>

      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">

        <span className="text-xs text-muted">
          Showing {recentTransactions.length} recent transactions
        </span>

        <Link
          to="/transactions"
          className="flex items-center gap-1 text-xs font-medium text-primary transition-opacity hover:opacity-70"
        >

          View all transactions

          <ArrowUpRight className="h-3.5 w-3.5" />

        </Link>

      </div>

    </Card>
  )
}
