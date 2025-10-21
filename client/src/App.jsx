import { Routes, Route } from 'react-router-dom'
import RootLayout from './layouts/RootLayout.jsx'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Signup from './pages/signup.jsx'
import Lab3D from './pages/Lab3D.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProtectedRoute from './authGuard/ProtectedRoute.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/auth/signup" element={<Signup />} />
        <Route path="/lab3d" element={<Lab3D />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Route>
    </Routes>
  )
}
