import { NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { isLoggedIn, clearLogin, getUser } from '../authState'

const base =
  'relative px-3 py-2 font-medium text-slate-300 hover:text-indigo-400 transition duration-300 ease-in-out'
const active =
  'text-indigo-400 after:content-[""] after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-full after:bg-indigo-500 after:rounded-full'

// Helpers
function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map(p => p[0]?.toUpperCase() || '').join('') || 'U'
}

function ProfileMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const onDocClick = (e) => {
      if (!open) return
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false)
      }
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const name = user?.name || 'User'
  const photoUrl = user?.photoUrl

  return (
    <div className="relative">
      <button
        ref={btnRef}
        onClick={() => setOpen(v => !v)}
        className="group inline-flex items-center gap-3 rounded-xl border border-slate-700/60 bg-slate-800/60 px-2.5 py-1.5 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {/* Avatar */}
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={`${name} avatar`}
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
            {getInitials(name)}
          </span>
        )}
        {/* Name */}
        <span className="hidden sm:block text-slate-200 text-sm font-medium">
          {name}
        </span>
        {/* Chevron */}
        <svg
          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {open && (
        <div
          ref={menuRef}
          role="menu"
          className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-slate-700/60 bg-slate-900 shadow-xl"
        >
          <div className="px-4 py-3 border-b border-slate-700/60">
            <p className="text-sm text-slate-400">Signed in as</p>
            <p className="truncate text-sm font-semibold text-slate-200">{name}</p>
          </div>

          <nav className="py-1">
            <NavLink
              to="/account"
              role="menuitem"
              className="block px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 focus:bg-slate-800 focus:outline-none"
              onClick={() => setOpen(false)}
            >
              My Account
              
            </NavLink>

            <NavLink
              to="/settings"
              role="menuitem"
              className="block px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 focus:bg-slate-800 focus:outline-none"
              onClick={() => setOpen(false)}
            >
              Settings
             
            </NavLink>

            <NavLink
              to="/certificate"
              role="menuitem"
              className="block px-4 py-2.5 text-sm text-slate-200 hover:bg-slate-800 focus:bg-slate-800 focus:outline-none"
              onClick={() => setOpen(false)}
            >
              Download Certificate
            </NavLink>

            <div className="my-1 border-t border-slate-700/60" />
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false)
                onLogout?.()
              }}
              className="block w-full px-4 py-2.5 text-left text-sm font-medium text-rose-400 hover:bg-slate-800 focus:bg-slate-800 focus:outline-none"
            >
              Logout
            </button>
          </nav>
        </div>
      )}
    </div>
  )
}

export default function Header() {
  const navigate = useNavigate()
  const [authed, setAuthed] = useState(isLoggedIn())
  const [user, setUser] = useState(getUser())

  useEffect(() => {
    const handleChange = () => {
      setAuthed(isLoggedIn())
      setUser(getUser())
    }
    // run on mount
    handleChange()
    // listen to storage + custom event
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
      console.error(`Logout failed: ${err?.message || err}`)
    }
    clearLogin()
    navigate('/')
  }

  return (
    <header className="w-full border-b border-slate-800 bg-slate-900 h-18 ">
      <div className="mx-auto max-w-[1340px] px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <NavLink
          to="/"
          end
          aria-label="Go to Home"
          title="Home"
          className="inline-flex items-center gap-3 p-1 -m-1"
        >

          <img
            src="/header-crop.png" // <-- replace with your logo’s actual path
            alt="Campus Cybersecurity Logo"
            className="h-14 w-auto object-contain block my-2 " // adjust height/width as needed
          />
          {/*}
          <span className="text-xl font-bold text-white tracking-tight">
            Campus Cybersecurity
          </span>
          */}
        </NavLink>

        {/* Nav + Profile */}
        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-4">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? `${base} ${active}` : base)}
            >
              Home
            </NavLink>
            {authed && (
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
                  Modules
                </NavLink>
              </>
            )}
            {!authed && (
              <>
                <NavLink
                  to="/auth"
                  className={({ isActive }) => (isActive ? `${base} ${active}` : base)}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/auth/signup"
                  className="inline-flex items-center justify-center rounded-xl border border-indigo-700 px-5 py-2 font-semibold text-indigo-200 hover:bg-indigo-900/40 focus:outline-none focus:ring-2 focus:ring-violet-400 transition"
                >
                  Join for Free
                </NavLink>
              </>
            )}
          </nav>

          {/* Profile or mobile auth links */}
          {authed ? (
            <ProfileMenu user={user} onLogout={handleLogout} />
          ) : (
            <div className="md:hidden flex items-center gap-2">
              <NavLink to="/auth" className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-indigo-400">
                Login
              </NavLink>
              <NavLink
                to="/auth/signup"
                className="inline-flex items-center justify-center rounded-lg border border-indigo-700 px-3 py-1.5 text-sm font-semibold text-indigo-200 hover:bg-indigo-900/40 focus:outline-none focus:ring-2 focus:ring-violet-400 transition"
              >
                Join
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
