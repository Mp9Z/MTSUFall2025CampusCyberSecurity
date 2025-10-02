
import { Link } from 'react-router-dom'

export default function Home() {
  



  return (
    <section className="space-y-6">
      <div className="text-center space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold">Home Page</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Welcome to the Campus Cybersecurity project.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link to="/lab3d" className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:brightness-95">
            Start Learning
          </Link>
          <Link to="/auth" className="px-4 py-2 rounded-xl border-2 border-indigo-600 text-indigo-700 font-semibold hover:bg-indigo-50">
            Sign Up
          </Link>
        </div>
      </div>

      <div>
      
      </div>
    </section>
  )
}
