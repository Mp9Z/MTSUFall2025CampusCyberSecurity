import { NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { isLoggedIn, clearLogin } from '../authState'  // 👈 import

const base =
  'px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 transition'
const active = 'underline font-semibold'

export default function Header() {
  const navigate = useNavigate()
  const [authed, setAuthed] = useState(isLoggedIn())

  // React to login/logout
  useEffect(() => {
    const handleChange = () => setAuthed(isLoggedIn())
    window.addEventListener('storage', handleChange)
    window.addEventListener('auth-changed', handleChange)
    return () => {
      window.removeEventListener('storage', handleChange)
      window.removeEventListener('auth-changed', handleChange)
    }
  }, [])

  const handleLogout = async () => {
    try {
      await fetch('http://127.0.0.1:5000/api/auth/signout', {
        method: 'POST',
        credentials: 'include',
      })
    } catch (err) {
      `Logout failed: ${err.message}`
    };
    clearLogin()
    navigate('/')
  }

  return (
    <header className="w-full border-b bg-slate-50">
      <div className="w-full px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
        {/* Logo */}
        <NavLink
          to="/"
          end
          aria-label="Go to Home"
          title="Home"
          className="inline-flex items-center gap-3 p-1 -m-1"
        >
          <img
            src="/logo.png"
            alt="Campus Cybersecurity"
            className="h-11 w-auto block cursor-pointer"
          />
        </NavLink>

        {/* Navigation */}
        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={({ isActive }) => (isActive ? `${base} ${active}` : base)}>
            Home
          </NavLink>

          {!authed ? (
            <NavLink to="/auth" className={({ isActive }) => (isActive ? `${base} ${active}` : base)}>
              Login
            </NavLink>
          ) : (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? `${base} ${active}` : base)}>
                Dashboard
              </NavLink>
              <NavLink to="/lab3d" className={({ isActive }) => (isActive ? `${base} ${active}` : base)}>
                3D Lab
              </NavLink>
              <button
                onClick={handleLogout}
                className={`${base} bg-red-500 text-white hover:bg-red-800 hover:text-white`}
              >
                Logout
              </button>
            </>
          )}

          
        </nav>
      </div>
    </header>
  )
}
