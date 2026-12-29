
import type {
  FinancialMetric,
  PortfolioPoint,
  Stock,
  Transaction,
  SpendingCategory,
} from '../types/financial'

export const financialMetrics: FinancialMetric[] = [
  {
    label: 'Total net worth',
    value: 84520,
    change: 12.8,
    period: 'vs. previous month',
    favorable: true,
  },
  {
    label: 'Portfolio value',
    value: 52340,
    change: 8.4,
    period: 'vs. previous month',
    favorable: true,
  },
  {
    label: 'Monthly income',
    value: 5200,
    change: 4.2,
    period: 'vs. previous month',
    favorable: true,
  },
  {
    label: 'Monthly expenses',
    value: 2480,
    change: -3.1,
    period: 'vs. previous month',
    favorable: true,
  },
]

export const portfolioHistory: PortfolioPoint[] = [
  { date: 'Jan', value: 32000 },
  { date: 'Feb', value: 34500 },
  { date: 'Mar', value: 33200 },
  { date: 'Apr', value: 37800 },
  { date: 'May', value: 36500 },
  { date: 'Jun', value: 41000 },
  { date: 'Jul', value: 39800 },
  { date: 'Aug', value: 43500 },
  { date: 'Sep', value: 42000 },
  { date: 'Oct', value: 47800 },
  { date: 'Nov', value: 48284.13 },
  { date: 'Dec', value: 52340 },
]

export const watchlist: Stock[] = [
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 182.45,
    change: 2.34,
    currency: 'USD',
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 245.82,
    change: 1.12,
    currency: 'USD',
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 482.16,
    change: -0.42,
    currency: 'USD',
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 218.76,
    change: 1.85,
    currency: 'USD',
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 312.48,
    change: -1.24,
    currency: 'USD',
  },
]

export const recentTransactions: Transaction[] = [
  {
    id: 'txn-001',
    description: 'Payroll deposit',
    category: 'Salary',
    amount: 2600,
    date: '2026-12-28',
    type: 'income',
  },
  {
    id: 'txn-002',
    description: 'Grocery shopping',
    category: 'Groceries',
    amount: 124.85,
    date: '2026-12-27',
    type: 'expense',
  },
  {
    id: 'txn-003',
    description: 'Netflix subscription',
    category: 'Entertainment',
    amount: 18.99,
    date: '2026-12-26',
    type: 'expense',
  },
  {
    id: 'txn-004',
    description: 'Freelance development',
    category: 'Freelance',
    amount: 450,
    date: '2026-12-24',
    type: 'income',
  },
  {
    id: 'txn-005',
    description: 'Gas station',
    category: 'Transportation',
    amount: 65.40,
    date: '2026-12-23',
    type: 'expense',
  },
]

export const spendingCategories: SpendingCategory[] = [
  { name: 'Housing', value: 1200, color: '#10b981' },
  { name: 'Food', value: 550, color: '#3b82f6' },
  { name: 'Transport', value: 350, color: '#a855f7' },
  { name: 'Entertainment', value: 230, color: '#f59e0b' },
  { name: 'Other', value: 150, color: '#71717a' },
]
