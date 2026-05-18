import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import MeetingMinutes from './pages/MeetingMinutes'
import Certificates from './pages/Certificates'
import Members from './pages/Members'
import Events from './pages/Events'
import TaskBoard from './pages/TaskBoard'
import Correspondence from './pages/Correspondence'
import Reports from './pages/Reports'

// TODO: replace with real auth check from Supabase session
const isAuthenticated = true 

function ProtectedRoute({ children }) {
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="minutes" element={<MeetingMinutes />} />
          <Route path="certificates" element={<Certificates />} />
          <Route path="members" element={<Members />} />
          <Route path="events" element={<Events />} />
          <Route path="tasks" element={<TaskBoard />} />
          <Route path="correspondence" element={<Correspondence />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
