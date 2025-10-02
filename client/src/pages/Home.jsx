import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="relative">
      <div className="mx-auto w-full max-w-screen-2xl px-6 py-14 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Copy */}
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              <span className="block">Protect Your Campus.</span>
              <span className="block text-indigo-600">Master Cybersecurity Skills.</span>
            </h1>

            <p className="text-lg text-slate-600">
              A scalable platform designed for every student—interactive lessons tailored to your institution.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/auth"
                className="inline-flex items-center justify-center rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white shadow-sm hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                Start Learning
              </Link>
              
            </div>

            {/* little trust/features blips */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-400"></span>
                Handles many students
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-500"></span>
                Customizable for any campus
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-slate-400"></span>
                24/7 support
              </div>
            </div>
          </div>

          {/* Right: Illustration */}
          <div className="relative">
            {/* Put your hero art as /public/hero.png or import from src/assets */}
            <img
              src="/hero.png"
              alt="Campus cybersecurity illustration"
              className="mx-auto w-full max-w-lg drop-shadow-xl"
            />
            {/* soft blobs for depth (optional) */}
            <div className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 rounded-full bg-indigo-100 blur-2xl"></div>
            <div className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-amber-100 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
