
# WealthHelpOS Frontend

The frontend application for the WealthHelpOS Financial
Intelligence Platform.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Zustand
- React Router
- Recharts
- Framer Motion

## Local Development

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

## Validation

```bash
npm run build
npm run lint
```

## Directory Structure

| Directory | Responsibility |
| --- | --- |
| components/charts | Financial visualizations |
| components/financial | Financial dashboard components |
| components/layout | Application navigation and layout |
| components/ui | Reusable interface components |
| constants | Shared application constants |
| data | Demonstration financial datasets |
| hooks | Reusable React hooks |
| pages | Application page components |
| stores | Global application state |
| types | TypeScript data models |
| utils | Shared utility functions |

## Theme System

WealthHelpOS supports dark and light themes using CSS custom
properties, Tailwind CSS, and persistent Zustand state.

## Data

The current frontend uses mock financial data.
Backend API integration is planned for future development.

For complete project documentation, see the
[main README](../README.md).
