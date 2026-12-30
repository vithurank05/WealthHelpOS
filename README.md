
# WealthHelpOS

### Financial Intelligence Platform

WealthHelpOS is a financial intelligence platform designed to bring
personal finance management, investment analytics, portfolio
simulation, and intelligent financial insights into a single
modern application.

The project is being developed as a full-stack financial
technology platform with an emphasis on scalable architecture,
responsive design, accessibility, and data visualization.

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/Status-In_Development-10B981)

---

## Table of Contents

- [Application Preview](#application-preview)
- [Project Overview](#project-overview)
- [Implemented Features](#implemented-features)
- [Technology Stack](#technology-stack)
- [Application Architecture](#application-architecture)
- [Application Modules](#application-modules)
- [Getting Started](#getting-started)
- [Engineering Principles](#engineering-principles)
- [Development Roadmap](#development-roadmap)
- [Financial Data Disclaimer](#financial-data-disclaimer)
- [Author](#author)

---

## Application Preview

### Dark Mode

The default dark theme provides a modern financial dashboard
with emerald accents, interactive charts, and financial metrics.

![WealthHelpOS Dark Dashboard](docs/screenshots/dashboard-dark.png)

### Light Mode

The light theme provides the same functionality with a clean,
professional, and accessible visual experience.

![WealthHelpOS Light Dashboard](docs/screenshots/dashboard-light.png)

### Mobile Experience

WealthHelpOS supports responsive layouts and mobile navigation,
allowing users to access their financial dashboard across
different screen sizes.

<p align="center">
  <img src="docs/screenshots/dashboard-mobile.png" width="300" alt="WealthHelpOS Mobile Dashboard" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-navigation.png" width="300" alt="WealthHelpOS Mobile Navigation" />
</p>

<p align="center">
  <em>Mobile financial dashboard and responsive navigation drawer</em>
</p>

---

## Project Overview

WealthHelpOS aims to simplify financial decision-making by providing
a centralized environment for monitoring financial activity,
analyzing investments, tracking market performance, and
exploring historical investment scenarios.

The current release establishes the frontend foundation using
demonstration financial data. Backend services, persistent
storage, and external integrations are planned for future phases.

## Implemented Features

### Financial Dashboard

- Net worth, portfolio, income, and expense metrics
- Interactive portfolio performance visualization
- Selectable portfolio time ranges
- Monthly spending breakdown
- Automatically calculated spending percentages
- Interactive spending category selection

### Market Watchlist

- Stock ticker symbols and company information
- Formatted stock prices
- Positive and negative market movement indicators
- Navigation to the planned Markets module

### Transaction Monitoring

- Recent income and expense transactions
- Transaction categories and formatted dates
- Currency formatting
- Responsive transaction table

### User Experience

- Persistent dark and light themes
- Collapsible desktop sidebar
- Responsive mobile navigation
- Reusable UI components
- Custom WealthHelpOS branding and favicon
- Keyboard-accessible navigation
- Reduced-motion CSS support
- Consistent financial data formatting

## Technology Stack

### Frontend

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| TypeScript | Static typing and maintainability |
| Vite | Development server and build tooling |
| Tailwind CSS | Responsive styling and design system |
| React Router | Client-side navigation |
| Zustand | Application state management |
| Recharts | Financial data visualization |
| Framer Motion | Interface animations |
| Lucide React | Interface icons |
| ESLint | Code quality and linting |

### Installed Libraries for Future Features

- TanStack Query
- Axios
- Lightweight Charts
- date-fns

### Planned Backend Infrastructure

| Technology | Purpose |
| --- | --- |
| Python | Backend programming language |
| FastAPI | REST API development |
| PostgreSQL | Relational database |
| SQLAlchemy | Database ORM |
| Alembic | Database migrations |
| Redis | Caching |
| Docker | Containerization |
| Pytest | Automated backend testing |
| GitHub Actions | Continuous integration |

## Application Architecture

The frontend follows a modular architecture that separates
presentation, application state, financial data, reusable
components, and utility functions.

```text
WealthHelpOS/
├── docs/
│   └── screenshots/
│       ├── dashboard-dark.png
│       ├── dashboard-light.png
│       ├── dashboard-mobile.png
│       └── mobile-navigation.png
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── charts/
│   │   │   │   ├── PortfolioChart.tsx
│   │   │   │   └── SpendingChart.tsx
│   │   │   ├── financial/
│   │   │   │   ├── MarketWatchlist.tsx
│   │   │   │   ├── RecentTransactions.tsx
│   │   │   │   └── StatCard.tsx
│   │   │   ├── layout/
│   │   │   │   ├── DashboardLayout.tsx
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── MobileNavigation.tsx
│   │   │   │   └── Sidebar.tsx
│   │   │   └── ui/
│   │   │       ├── BrandLogo.tsx
│   │   │       └── Card.tsx
│   │   ├── constants/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── stores/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   ├── README.md
│   └── vite.config.ts
├── .gitignore
└── README.md
```

### Architectural Design

| Layer | Responsibility |
| --- | --- |
| Presentation | Dashboard pages and interface components |
| Visualization | Interactive financial charts |
| State Management | Persistent application preferences |
| Data | Demonstration financial datasets |
| Types | Strongly typed financial data models |
| Utilities | Currency, date, and percentage formatting |
| Navigation | Application routing and responsive layouts |

## Application Modules

| Module | Development Status |
| --- | --- |
| Overview | Initial implementation complete |
| Markets | Planned |
| Portfolio | Planned |
| Trade | Planned |
| Transactions | Dashboard preview implemented |
| Budgets | Planned |
| Investment Simulator | Planned |
| AI Insights | Planned |
| Watchlist | Dashboard preview implemented |
| Settings | Planned |

## Getting Started

### Prerequisites

- Node.js compatible with the installed Vite version
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/vithurank05/WealthHelpOS.git
```

Navigate to the frontend:

```bash
cd WealthHelpOS/frontend
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local application:

```text
http://localhost:5173
```

### Available Commands

| Command | Description |
| --- | --- |
| npm run dev | Start the development server |
| npm run build | Create a production build |
| npm run lint | Run ESLint |
| npm run preview | Preview the production build |

### Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Code Quality

Run ESLint to identify potential code quality issues:

```bash
npm run lint
```

## Engineering Principles

- Modular and reusable component architecture
- Strongly typed financial data models
- Separation of concerns
- Responsive and accessible interface design
- Centralized theme management
- Consistent financial data formatting
- Incremental feature development
- Meaningful Git commit history
- Validation before feature integration

## Development Roadmap

### Phase 1 — Frontend Foundation

- [x] Initialize React and TypeScript application
- [x] Configure Tailwind CSS and design system
- [x] Implement persistent dark and light themes
- [x] Establish application routing
- [x] Build financial overview dashboard
- [x] Implement interactive portfolio chart
- [x] Implement spending analytics chart
- [x] Build market watchlist component
- [x] Build recent transactions table
- [x] Implement responsive mobile navigation
- [x] Finalize custom branding and visual polish
- [x] Document frontend architecture

### Future Development Phases

- [ ] Phase 2: Backend infrastructure
- [ ] Phase 3: Database and authentication
- [ ] Phase 4: Financial management system
- [ ] Phase 5: Market data integration
- [ ] Phase 6: Portfolio management and virtual trading
- [ ] Phase 7: Historical investment simulator
- [ ] Phase 8: Intelligent financial insights
- [ ] Phase 9: Automated testing and security
- [ ] Phase 10: Deployment and production optimization

## Financial Data Disclaimer

WealthHelpOS is an educational software engineering project.

The current application uses fictional financial and market
data for demonstration purposes. It does not execute real
financial transactions, connect to real bank accounts, or
provide professional investment advice.

Future virtual trading and investment simulation features
are intended for educational and analytical purposes.

## Author

**Vithuran Kankatharan**

Computer Science Student | Ontario Tech University

[GitHub Profile](https://github.com/vithurank05)

---

<p align="center">
  <strong>WealthHelpOS</strong>
  <br />
  Financial Intelligence Platform
</p>
