
import {
  LayoutDashboard,
  ChartCandlestick,
  Wallet,
  ArrowLeftRight,
  Receipt,
  ChartPie,
  Calculator,
  Sparkles,
  Star,
  Settings,
} from 'lucide-react'

export const navigation = [
  {
    label: 'Overview',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    label: 'Markets',
    path: '/markets',
    icon: ChartCandlestick,
  },
  {
    label: 'Portfolio',
    path: '/portfolio',
    icon: Wallet,
  },
  {
    label: 'Trade',
    path: '/trade',
    icon: ArrowLeftRight,
  },
  {
    label: 'Transactions',
    path: '/transactions',
    icon: Receipt,
  },
  {
    label: 'Budgets',
    path: '/budgets',
    icon: ChartPie,
  },
  {
    label: 'Simulator',
    path: '/simulator',
    icon: Calculator,
  },
  {
    label: 'AI Insights',
    path: '/insights',
    icon: Sparkles,
  },
  {
    label: 'Watchlist',
    path: '/watchlist',
    icon: Star,
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings,
  },
]
