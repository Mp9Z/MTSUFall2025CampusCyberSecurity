import { Routes, Route } from 'react-router-dom'
import RootLayout from './layouts/RootLayout.jsx'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'        // Sign In
import Signup from './pages/signup.jsx'    // ⬅️ New
import Lab3D from './pages/Lab3D.jsx'
import Dashboard from './pages/Dashboard.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />                 {/* Sign In */}
        <Route path="/auth/signup" element={<Signup />} />        {/* Sign Up */}
        <Route path="/lab3d" element={<Lab3D />} />
        <Route path="/dashboard" element={<Dashboard />} />

      </Route>
    </Routes>
  )
}
