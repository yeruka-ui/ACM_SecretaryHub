import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/dashboard',      label: 'Dashboard' },
  { to: '/minutes',        label: 'Meeting Minutes' },
  { to: '/certificates',   label: 'Certificates' },
  { to: '/members',        label: 'Members' },
  { to: '/events',         label: 'Events' },
  { to: '/tasks',          label: 'Task Board' },
  { to: '/correspondence', label: 'Correspondence' },
  { to: '/reports',        label: 'Reports' },
]

export default function Sidebar() {
  return (
    <aside className="w-60 min-h-screen bg-acm-dark text-white flex flex-col">
      <div className="px-6 py-5 border-b border-white/10">
        <p className="text-xs font-semibold uppercase tracking-widest text-white/50">AUF-ACM</p>
        <h1 className="text-lg font-bold">SecretaryHub</h1>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-acm-blue text-white'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-6 py-4 border-t border-white/10 text-xs text-white/40">
        {/* TODO: show logged-in user info here */}
        Logged in as: —
      </div>
    </aside>
  )
}
