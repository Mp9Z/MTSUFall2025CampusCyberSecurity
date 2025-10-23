import { NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { isLoggedIn, clearLogin } from '../authState'  // 👈 import

const base =
  'relative px-3 py-2 font-medium text-slate-300 hover:text-indigo-400 transition duration-300 ease-in-out'
const active =
  'text-indigo-400 after:content-[""] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-full after:bg-indigo-500 after:rounded-full'

export default function Header() {
  const navigate = useNavigate()
  const [authed, setAuthed] = useState(isLoggedIn())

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
    }
    clearLogin()
    navigate('/')
  }

  return (
    <header className="w-full border-b border-slate-800 bg-slate-900">
      <div className="mx-auto max-w-[1340px] px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
        {/* Logo */}
        <NavLink
          to="/"
          end
          aria-label="Go to Home"
          title="Home"
          className="inline-flex items-center gap-3 p-1 -m-1"
        >
          <span className="text-xl font-bold text-white tracking-tight">
            Campus Cybersecurity
          </span>
          {/*}
          <img
            src="/headerlogo.png"
            alt="Campus Cybersecurity"
            className="h-11 w-auto block cursor-pointer"
          />
          */}
        </NavLink>

        {/* Navigation */}
        <nav className="flex items-center gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? `${base} ${active}` : base)}
          >
            Home
          </NavLink>

          {!authed ? (
            <>
              <NavLink
                to="/auth"
                className={({ isActive }) => (isActive ? `${base} ${active}` : base)}
              >
                Login
              </NavLink>

              {/* ✅ Join for Free button stays CTA */}
              <NavLink
                to="/auth/signup"
                className="inline-flex items-center justify-center rounded-xl border border-indigo-700 px-5 py-2 font-semibold text-indigo-200 hover:bg-indigo-900/40 focus:outline-none focus:ring-2 focus:ring-violet-400 transition"
              >
                Join for Free
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) => (isActive ? `${base} ${active}` : base)}
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/lab3d"
                className={({ isActive }) => (isActive ? `${base} ${active}` : base)}
              >
                3D Lab
              </NavLink>
              <button
                onClick={handleLogout}
                className="px-3 py-2 font-medium text-red-400 hover:text-red-500 transition duration-300 ease-in-out"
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
