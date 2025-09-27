import { Link, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Lab3D from './pages/Lab3D.jsx'

export default function App() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: 16 }}>
      <header style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        <Link to="/">Home</Link>
        <Link to="/auth">Sign in / Sign up</Link>
        <Link to="/lab3d">3D Lab</Link>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/lab3d" element={<Lab3D />} />
      </Routes>
    </div>
  )
}