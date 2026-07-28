import { NavLink } from 'react-router-dom'

const items = [
  { to: '/', label: 'Home' },
  { to: '/chat', label: 'Chat' },
  { to: '/history', label: 'History' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/settings', label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 p-4 lg:w-64">
      <div className="mb-4 rounded-xl bg-slate-950/70 p-4">
        <p className="text-sm font-semibold text-cyan-400">Workspace</p>
        <p className="mt-1 text-sm text-slate-400">24 agents online</p>
      </div>

      <nav className="space-y-2">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center rounded-xl px-3 py-2 text-sm transition ${isActive ? 'bg-cyan-500/20 text-cyan-300' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
