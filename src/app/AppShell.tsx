import { NavLink, Outlet } from 'react-router'
import { House, Dumbbell, History, ChartNoAxesCombined, Ellipsis } from 'lucide-react'

const navigationItems = [
  { label: 'Home', path: '/', icon: House },
  { label: 'Workout', path: '/workout', icon: Dumbbell },
  { label: 'History', path: '/history', icon: History },
  { label: 'Stats', path: '/stats', icon: ChartNoAxesCombined },
  { label: 'More', path: '/more', icon: Ellipsis },
]

function PrimaryNavigation() {
  return (
    <nav className="primary-navigation" aria-label="Primary navigation">
      {navigationItems.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            className="navigation-link"
            key={item.path}
            to={item.path}
            end={item.path === '/'}
          >
            <Icon size={24} aria-hidden={true} />
            <span>{item.label}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}

export default function AppShell() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <span>Fitness App</span>
      </header>

      <PrimaryNavigation />

      <main className="app-content">
        <div className="page-container">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
