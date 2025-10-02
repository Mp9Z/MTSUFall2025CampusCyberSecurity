// App.jsx
import { NavLink, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Lab3D from './pages/Lab3D.jsx'

const linkStyle = {
  textDecoration: 'none',
  padding: '8px 10px',
  borderRadius: 8,
}

const activeStyle = {
  fontWeight: 700,
  textDecoration: 'underline',
}

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 16px',
          borderBottom: '1px solid #eee',
          gap: 16,
          flexWrap: 'wrap', // lets it wrap on small screens
        }}
      >
        {/* Left: Logo */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src="/logo.png" // put logo.jpg in /public/logo.jpg (NOT .jog)
            alt="Campus Cybersecurity"
            style={{ height: 44, width: 'auto', display: 'block' }}
          />
         
        </a>

        {/* Right: Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeStyle : null),
            })}
          >
            Home
          </NavLink>
          <NavLink
            to="/auth"
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeStyle : null),
            })}
          >
            Sign in / Sign up
          </NavLink>
          <NavLink
            to="/lab3d"
            style={({ isActive }) => ({
              ...linkStyle,
              ...(isActive ? activeStyle : null),
            })}
          >
            3D Lab
          </NavLink>
        </nav>
      </header>

      {/* Main content */}
      <main style={{ padding: 16 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/lab3d" element={<Lab3D />} />
        </Routes>
      </main>
    </div>
  )
}
