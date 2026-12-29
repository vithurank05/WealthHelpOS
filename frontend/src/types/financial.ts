
export interface FinancialMetric {
  label: string
  value: number
  change: number
  period: string
  favorable: boolean
}

export interface PortfolioPoint {
  date: string
  value: number
}

export interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  currency: 'CAD' | 'USD'
}

export interface Transaction {
  id: string
  description: string
  category: string
  amount: number
  date: string
  type: 'income' | 'expense'
}

export interface SpendingCategory {
  name: string
  value: number
  color: string
}
