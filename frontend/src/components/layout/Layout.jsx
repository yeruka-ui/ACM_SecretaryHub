import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

const pageTitles = {
  '/dashboard':      'Dashboard',
  '/minutes':        'Meeting Minutes',
  '/certificates':   'Certificates',
  '/members':        'Member Registry',
  '/events':         'Event Tracker',
  '/tasks':          'Task Board',
  '/correspondence': 'Correspondence Log',
  '/reports':        'Reports & Summaries',
}

export default function Layout() {
  const { pathname } = useLocation()
  const title = pageTitles[pathname] ?? 'SecretaryHub'

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar title={title} />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
