import { Link } from "react-router-dom";

/** Utility: brand gradient for headings/text accents (bright on dark) */
const brandGradient =
  "bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent";

/** Global container: center + cap content at 1400px with comfy side padding */
const container = "mx-auto w-full max-w-[1400px] px-6 xl:px-8";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 overflow-x-hidden">
      <div className="w-full">
        {/* ===== HERO (dark with video bg + feathered edges) ===== */}
        <section className="relative min-h-[80vh] w-full overflow-hidden">
          {/* VIDEO — full width */}
          <video
            className="pointer-events-none absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
            src="/hero.mp4"
            poster="/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            controlsList="nodownload noplaybackrate"
          />

          {/* Darken tint */}
          <div className="absolute inset-0 bg-black/70" />

          {/* Feather into site background (left/right/bottom) */}
          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-slate-900 to-transparent md:w-0" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-slate-900 to-transparent md:w-0" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-900 to-transparent md:h-40" />

          {/* Subtle top purple glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_60rem_at_50%_-20%,rgba(99,102,241,0.20),transparent)]" />

          {/* CONTENT (centered, with top margin to move it down) */}
          <div className={`relative z-10 ${container} pt-28 pb-16 md:pt-70 md:pb-20`}>
            <div className="grid items-center gap-8 lg:grid-cols-2">
              {/* Left: Copy */}
              <div className="space-y-6">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  <span className="block">Protect Your Campus.</span>
                  <span className={`block ${brandGradient}`}>
                    Master Cybersecurity Skills.
                  </span>
                </h1>

                <p className="text-lg text-slate-200/90 max-w-xl">
                  A scalable platform designed for every student—interactive
                  lessons tailored to your institution.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/auth"
                    className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-violet-400"
                  >
                    Start Learning
                  </Link>
                  <Link
                    to="#"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("how-it-works")?.scrollIntoView({
                        behavior: "smooth",
                      });
                    }}
                    className="inline-flex items-center justify-center rounded-xl border border-indigo-700 px-5 py-3 font-semibold text-indigo-200 hover:bg-indigo-900/40 focus:outline-none focus:ring-2 focus:ring-violet-400"
                  >
                    How It Works
                  </Link>
                </div>

                {/* trust points */}
                <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-300">
                  <BadgeDot color="bg-emerald-400">Secure by design</BadgeDot>
                  <BadgeDot color="bg-violet-400">Production tested</BadgeDot>
                  <BadgeDot color="bg-indigo-400">SOC-friendly</BadgeDot>
                </div>
              </div>

              {/* Right: Illustration (optional) */}
              <div className="relative">
                <div className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 rounded-full bg-indigo-900/40 blur-2xl" />
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-purple-900/40 blur-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* ===== TRUST BAR ===== */}
        <section
          aria-label="Trusted by"
          className="border-slate-800/60 bg-slate-900/40"
        >
          <div className={`${container} py-6`}>
            <p className="text-center text-xs font-medium uppercase tracking-wider text-slate-400">
              Trusted by students and faculty at
            </p>
            <div className="mt-4 grid grid-cols-2 items-center gap-6 opacity-90 sm:grid-cols-3 lg:grid-cols-6">
              {["MTSU", "Belmont", "Vandy", "TSU", "UTK", "APSU"].map((name) => (
                <div
                  key={name}
                  className="flex items-center justify-center rounded-lg border border-slate-800/60 bg-slate-800/40 px-3 py-2 text-sm font-semibold text-slate-200 shadow-sm"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== ABOUT / VALUE PROP (dark) ===== */}
        <section aria-labelledby="about" className="bg-slate-900 py-16">
          <div className={`${container} py-16`}>
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              {/* Left copy */}
              <div>
                <h2
                  id="about"
                  className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl"
                >
                  A{" "}
                  <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                    modern
                  </span>{" "}
                  cybersecurity{" "}
                  <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                    lab
                  </span>{" "}
                  for every{" "}
                  <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                    Institution
                  </span>
                </h2>

                <p className="mt-4 max-w-2xl text-lg text-slate-300">
                  CyberShieldEdu delivers hands-on modules that make core
                  concepts stick—phishing, password hygiene, social engineering,
                  secure browsing, and more. Tailor pathways for freshmen,
                  residence life, or advanced CS cohorts with a click.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <Feature
                    title="Curriculum-aligned"
                    desc="Tailored to each institution"
                    tone="indigo"
                  />
                  <Feature
                    title="Scales campus-wide"
                    desc="From 30 to 30,000 learners"
                    tone="violet"
                  />
                  <Feature
                    title="24/7 Support"
                    desc="Contact us anytime via chat or email"
                    tone="purple"
                  />
                  <Feature
                    title="Accessible by design"
                    desc="WCAG, captions, transcripts, keyboard support."
                    tone="slate"
                  />
                </div>
              </div>

              {/* Right-side illustration */}
              <div className="relative">
                <div className="mx-auto w-full max-w-lg rounded-xl overflow-hidden">
                  <img
                    src="/hero2.png"
                    alt="Security modules illustration"
                    className="mx-auto w-full max-w-full"
                  />
                </div>
                <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-indigo-900/30 blur-2xl" />
                <div className="pointer-events-none absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-purple-900/30 blur-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* ===== HOW IT WORKS ===== */}
        <section
          id="how-it-works"
          aria-labelledby="flow"
          className="border-t border-slate-800/60 bg-slate-900/30"
        >
          <div className={`${container} py-16`}>
            <h2
              id="flow"
              className="text-2xl font-bold sm:text-3xl text-slate-100"
            >
              How it works
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <Step
                n="1"
                title="Connect & brand"
                desc="SSO, theming, and starter pathways."
              />
              <Step
                n="2"
                title="Assign modules"
                desc="Target by course, dorm, or cohort."
              />
              <Step
                n="3"
                title="Measure & improve"
                desc="Analytics, exports, iterate each term."
              />
            </div>
          </div>
        </section>

        {/* ===== FEATURED MODULES ===== */}
        <section aria-labelledby="courses" className="bg-slate-900">
          <div className={`${container} py-16`}>
            <div className="flex items-end justify-between">
              <h2
                id="courses"
                className={`text-2xl font-bold sm:text-3xl ${brandGradient}`}
              >
                Featured Modules
              </h2>
              <Link
                to="/courses"
                className="text-sm font-medium text-indigo-300 hover:underline"
              >
                Browse all modules →
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <CourseCard
                to="/courses/phishing-awareness"
                emoji="🎣"
                title="Phishing Awareness"
                desc="Simulated emails, red flags, reporting drills."
              />
              <CourseCard
                to="/courses/password-security"
                emoji="🔐"
                title="Password Security"
                desc="MFA, passphrases, manager best practices."
              />
              <CourseCard
                to="/courses/social-engineering"
                emoji="🛡️"
                title="Social Engineering Defense"
                desc="Pretexting, tailgating, help-desk scripts."
              />
            </div>

            <p className="mt-10 text-xs text-slate-400">
              HartComputing—Based in Nashville.
            </p>
          </div>
        </section>

        {/* ===== CTA (dark purple glow) ===== */}
        <section className="relative overflow-hidden rounded-[1.5rem] my-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_60rem_at_50%_-10%,rgba(99,102,241,0.12),transparent)]" />
          <div className={`${container} py-16`}>
            <div className="flex flex-col items-start gap-6 rounded-2xl border border-slate-800/60 bg-gradient-to-b from-slate-900/80 to-slate-800/60 p-8 backdrop-blur">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to launch on your campus?
              </h2>
              <p className="max-w-2xl text-slate-300">
                Get a guided demo, see modules in action, and receive an
                adoption plan tailored to your institution.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 px-5 py-3 font-semibold text-white shadow-lg hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-violet-400"
                >
                  Request a Demo
                </Link>
                <Link
                  to="/docs/getting-started"
                  className="inline-flex items-center justify-center rounded-xl border border-indigo-700/40 px-5 py-3 font-semibold text-indigo-200 hover:bg-indigo-900/30"
                >
                  View Docs
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="bg-slate-900 border-t border-slate-800/60">
          <div className={`${container} py-12`}>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <FooterCol
                title="Product"
                links={[
                  ["Modules", "/courses"],
                  ["Pricing", "/pricing"],
                  ["Analytics", "/analytics"],
                  ["Accessibility", "/accessibility"],
                ]}
              />
              <FooterCol
                title="Resources"
                links={[
                  ["Docs", "/docs/getting-started"],
                  ["Security", "/security"],
                  ["Status", "/status"],
                  ["FAQ", "/faq"],
                ]}
              />
              <FooterCol
                title="Company"
                links={[
                  ["About", "/about"],
                  ["Careers", "/careers"],
                  ["News", "/news"],
                  ["Contact", "/contact"],
                ]}
              />
              <div>
                <h3 className="text-sm font-semibold text-slate-100">
                  Stay in the loop
                </h3>
                <p className="mt-3 text-sm text-slate-400">
                  Updates on new modules and campus case studies.
                </p>
                <form className="mt-4 flex max-w-sm gap-2">
                  <input
                    type="email"
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-400"
                    placeholder="you@school.edu"
                    aria-label="Email address"
                  />
                  <button
                    type="button"
                    className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:brightness-110"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
            <div className="mt-10 border-t border-slate-800/60 pt-6 text-sm text-slate-400">
              © {new Date().getFullYear()} CyberShieldEdu · HartComputing
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

/* ---------- Small Presentational Components (dark variants) ---------- */

function BadgeDot({ color, children }) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-300">
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${color}`} />
      <span>{children}</span>
    </div>
  );
}

function Feature({ title, desc, tone = "indigo" }) {
  const toneMap = {
    indigo: "bg-indigo-900/40 text-indigo-300 ring-indigo-800",
    violet: "bg-violet-900/40 text-violet-300 ring-violet-800",
    purple: "bg-purple-900/40 text-purple-300 ring-purple-800",
    slate: "bg-slate-800/40 text-slate-200 ring-slate-700",
  }[tone];

  return (
    <div className="group rounded-2xl border border-slate-800/60 bg-slate-800/40 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-violet-800">
      <div
        className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ${toneMap}`}
      >
        <span className="text-base">★</span>
      </div>
      <p className="font-semibold text-slate-100">{title}</p>
      <p className="mt-1 text-sm text-slate-300">{desc}</p>
    </div>
  );
}

function Step({ n, title, desc }) {
  return (
    <div className="rounded-2xl border border-slate-800/60 bg-slate-800/30 p-5 shadow-sm">
      <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-900/40 to-purple-900/40 font-semibold text-indigo-200 ring-1 ring-indigo-800">
        {n}
      </div>
      <p className="font-semibold text-slate-100">{title}</p>
      <p className="mt-1 text-sm text-slate-300">{desc}</p>
    </div>
  );
}

function CourseCard({ to, emoji, title, desc }) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-slate-800/60 bg-slate-800/40 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-violet-800"
    >
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 ring-1 ring-indigo-800">
        <span className="text-lg">{emoji}</span>
      </div>
      <p className="text-base font-semibold text-slate-100">{title}</p>
      <p className="mt-1 text-sm text-slate-300">{desc}</p>
      <span className="mt-3 inline-block text-sm font-medium text-indigo-300">
        Start module →
      </span>
    </Link>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-slate-400">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link to={href} className="hover:text-indigo-300 hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
