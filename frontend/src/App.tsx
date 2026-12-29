
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import { useTheme } from './hooks/useTheme'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { Overview } from './pages/Overview'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { navigation } from './constants/navigation'

function App() {
  useTheme()

  return (
    <BrowserRouter>
      <Routes>

        <Route element={<DashboardLayout />}>

          <Route index element={<Overview />} />

          {navigation
            .filter((item) => item.path !== '/')
            .map((item) => (
              <Route
                key={item.path}
                path={item.path}
                element={
                  <PlaceholderPage title={item.label} />
                }
              />
            ))}

          <Route
            path="*"
            element={
              <PlaceholderPage title="Page not found" />
            }
          />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
