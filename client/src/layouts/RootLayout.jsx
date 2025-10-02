import { Outlet } from 'react-router-dom'
import Header from '../components/Header.jsx'

export default function RootLayout() {
  return (
    <div className="min-h-dvh w-full flex flex-col bg-white text-slate-900 font-sans">
      <Header />
      {/* full-bleed content */}
      <main className="flex-1 w-full px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
