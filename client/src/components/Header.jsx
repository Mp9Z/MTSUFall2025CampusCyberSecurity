import { NavLink } from 'react-router-dom'

const base =
  'px-3 py-2 rounded-lg font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 transition'
const active = 'underline font-semibold'

export default function Header() {
  return (
    <header className="w-full border-b bg-slate-50">
      {/* full width header row */}
      <div className="w-full px-6 py-3 flex items-center justify-between gap-4 flex-wrap">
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
            {/* Optional visible title next to logo:
            <span className="text-lg font-bold">Campus Cybersecurity</span>
            */}
        </NavLink>


        <nav className="flex items-center gap-2">
          <NavLink to="/" end className={({isActive}) => (isActive ? `${base} ${active}` : base)}>Home</NavLink>
          <NavLink to="/auth" className={({isActive}) => (isActive ? `${base} ${active}` : base)}>Login</NavLink>
          <NavLink to="/lab3d" className={({isActive}) => (isActive ? `${base} ${active}` : base)}>3D Lab</NavLink>
        </nav>
      </div>
    </header>
  )
}
