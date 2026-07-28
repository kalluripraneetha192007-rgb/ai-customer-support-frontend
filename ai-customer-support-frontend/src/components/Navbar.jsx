import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/useAppContext.jsx'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/chat', label: 'Chat' },
  { to: '/history', label: 'History' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/settings', label: 'Settings' },
]

export default function Navbar() {
  const navigate = useNavigate()
  const { isAuthenticated, logout } = useAppContext()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-6">
        <Link to="/" className="text-lg font-semibold tracking-wide text-white">
          Support AI
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm transition ${isActive ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="rounded-full border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800">
                Login
              </Link>
              <Link to="/register" className="rounded-full bg-cyan-500 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-400">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
