import { Link } from "react-router-dom";

/** Utility: brand gradient for headings/text accents */
const brandGradient =
  "bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 bg-clip-text text-transparent";

export default function Home() {
  return (
   <main className="min-h-screen from-slate-50 via-white to-violet-50 text-slate-900">

      {/* ===== HERO (your original content, with subtle purple tweaks) ===== */}
      <section className="relative">
        <div className="mx-auto w-full max-w-screen-2xl px-6 py-14 md:py-20 xl:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            {/* Left: Copy */}
            <div className="space-y-6">
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                <span className="block">Protect Your Campus.</span>
                <span className={`block ${brandGradient}`}>
                  Master Cybersecurity Skills.
                </span>
              </h1>

              <p className="text-lg text-slate-600">
                A scalable platform designed for every student—interactive lessons
                tailored to your institution.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/auth"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-violet-400"
                >
                  Start Learning
                </Link>
                <Link
                  to="#"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center rounded-xl border border-indigo-200 px-5 py-3 font-semibold text-indigo-700 hover:bg-indigo-50 focus:outline-none focus:ring-2 focus:ring-violet-400"
                >
                  How It Works
                </Link>

              </div>

              {/* trust points with purple dots */}
             
            </div>

            {/* Right: Illustration (swap for animation later) */}
            <div className="relative">
              <img
                src="/hero2.png"
                alt="Campus cybersecurity illustration"
                className="mx-auto w-full max-w-lg drop-shadow-xl"
              />
              <div className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 rounded-full bg-indigo-100 blur-2xl" />
              <div className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-purple-100 blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <section aria-label="Trusted by" className="border-y border-slate-100 bg-slate-50/60">
        <div className="mx-auto max-w-screen-2xl px-6 py-6 xl:px-8">
          <p className="text-center text-xs font-medium uppercase tracking-wider text-slate-500">
            Trusted by students and faculty at
          </p>
          <div className="mt-4 grid grid-cols-2 items-center gap-6 opacity-90 sm:grid-cols-3 lg:grid-cols-6">
            {["MTSU","Belmont","Vandy","TSU","UTK","APSU"].map((name) => (
              <div
                key={name}
                className="flex items-center justify-center rounded-lg border border-indigo-100 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
{/* ===== ABOUT / VALUE PROP (purple just on key words) ===== */}
<section aria-labelledby="about" className="bg-white">
  <div className="mx-auto max-w-screen-2xl px-6 py-16 xl:px-8">
    <div className="grid gap-12 lg:grid-cols-2">
      {/* Left copy */}
      <div>
        <h2 id="about" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          A <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 bg-clip-text text-transparent">modern</span>{' '}
          cybersecurity <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 bg-clip-text text-transparent">lab</span>{' '}
          for every <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 bg-clip-text text-transparent">Institution</span>
        </h2>

        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          CyberShieldEdu delivers hands-on modules that make core concepts stick—phishing, password hygiene,
          social engineering, secure browsing, and more. Tailor pathways for freshmen, residence life, or
          advanced CS cohorts with a click.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Feature
            title="Curriculum-aligned"
            desc="Tailored to each institution"
            tone="indigo"
          />
          <Feature
            title="Scales campus-wide"
            desc="From 30 to 30,000 learners "
            tone="violet"
          />
          <Feature
            title="24/7 Support"
            desc="Contact us anytime via chat or email"
            tone="purple"
          />
          <Feature
            title="Accessible by design?"
            desc="WCAG, captions, transcripts, keyboard support."
            tone="slate"
          />
        </div>
      </div>

      {/* Right-side illustration (or swap for animation later) */}
      <div className="relative">
        <img
          src="/about-illustration.png"   // replace or remove if not available
          alt="Security modules illustration"
          className="mx-auto w-full max-w-md drop-shadow-xl"
        />
        <div className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-indigo-100 blur-2xl"></div>
        <div className="pointer-events-none absolute -right-6 -bottom-6 h-20 w-20 rounded-full bg-purple-100 blur-2xl"></div>
      </div>
    </div>
  </div>
</section>


      {/* ===== HOW IT WORKS (purple step markers) ===== */}
      <section id="how-it-works" aria-labelledby="flow" className="border-t border-slate-100 bg-slate-50/60">
        <div className="mx-auto max-w-screen-2xl px-6 py-16 xl:px-8">
          <h2 id="flow" className="text-2xl font-bold sm:text-3xl text-slate-900">
            How it works
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <Step n="1" title="Connect & brand" desc="SSO, theming, and starter pathways." />
            <Step n="2" title="Assign modules" desc="Target by course, dorm, or cohort." />
            <Step n="3" title="Measure & improve" desc="Analytics, exports, iterate each term." />
          </div>
        </div>
      </section>

      {/* ===== FEATURED MODULES (purple hover + gradient title) ===== */}
      <section aria-labelledby="courses" className="bg-white">
        <div className="mx-auto max-w-screen-2xl px-6 py-16 xl:px-8">
          <div className="flex items-end justify-between">
            <h2 id="courses" className={`text-2xl font-bold sm:text-3xl ${brandGradient}`}>
              Featured Modules
            </h2>
            <Link to="/courses" className="text-sm font-medium text-indigo-600 hover:underline">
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

          <p className="mt-10 text-xs text-slate-500">HartComputing—Based in Nashville.</p>
        </div>
      </section>

   

      {/* ===== CTA (purple glow) ===== */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_60rem_at_50%_-10%,rgba(99,102,241,0.28),transparent)]" />
        <div className="mx-auto max-w-screen-2xl px-6 py-16 xl:px-8">
          <div className="flex flex-col items-start gap-6 rounded-2xl border border-indigo-900/40 bg-slate-900/60 p-8 backdrop-blur">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ready to launch on your campus?
            </h2>
            <p className="max-w-2xl text-slate-300">
              Get a guided demo, see modules in action, and receive an adoption plan tailored to
              your institution.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-3 font-semibold text-white shadow-sm hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-violet-400"
              >
                Request a Demo
              </Link>
              <Link
                to="/docs/getting-started"
                className="inline-flex items-center justify-center rounded-xl border border-indigo-400/40 px-5 py-3 font-semibold text-indigo-100 hover:bg-indigo-950/30"
              >
                View Docs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-white">
        <div className="mx-auto max-w-screen-2xl px-6 py-12 xl:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <FooterCol title="Product" links={[
              ["Modules","/courses"],
              ["Pricing","/pricing"],
              ["Analytics","/analytics"],
              ["Accessibility","/accessibility"],
            ]}/>
            <FooterCol title="Resources" links={[
              ["Docs","/docs/getting-started"],
              ["Security","/security"],
              ["Status","/status"],
              ["FAQ","/faq"],
            ]}/>
            <FooterCol title="Company" links={[
              ["About","/about"],
              ["Careers","/careers"],
              ["News","/news"],
              ["Contact","/contact"],
            ]}/>
            <div>
              <h3 className="text-sm font-semibold">Stay in the loop</h3>
              <p className="mt-3 text-sm text-slate-600">
                Updates on new modules and campus case studies.
              </p>
              <form className="mt-4 flex max-w-sm gap-2">
                <input
                  type="email"
                  className="w-full rounded-lg border border-indigo-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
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
          <div className="mt-10 border-t border-slate-100 pt-6 text-sm text-slate-500">
            © {new Date().getFullYear()} CyberShieldEdu · HartComputing
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ---------- Small Presentational Components ---------- */

function BadgeDot({ color, children }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${color}`} />
      {children}
    </div>
  );
}

function Feature({ title, desc, tone = "indigo" }) {
  const toneMap = {
    indigo: "bg-indigo-50 text-indigo-700 ring-indigo-100",
    violet: "bg-violet-50 text-violet-700 ring-violet-100",
    purple: "bg-purple-50 text-purple-700 ring-purple-100",
    slate: "bg-slate-50 text-slate-700 ring-slate-100",
  }[tone];
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-violet-200">
      <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ${toneMap}`}>
        <span className="text-base">★</span>
      </div>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
    </div>
  );
}



function Step({ n, title, desc }) {
  return (
    <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
      <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 font-semibold text-indigo-700 ring-1 ring-indigo-100">
        {n}
      </div>
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function CourseCard({ to, emoji, title, desc }) {
  return (
    <Link
      to={to}
      className="group rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-violet-200"
    >
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 ring-1 ring-indigo-100">
        <span className="text-lg">{emoji}</span>
      </div>
      <p className="text-base font-semibold">{title}</p>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
      <span className="mt-3 inline-block text-sm font-medium text-indigo-600">
        Start module →
      </span>
    </Link>
  );
}



function FooterCol({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-slate-600">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link to={href} className="hover:text-indigo-700 hover:underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
