import { useNavigate, Link } from "react-router-dom";

const card =
  "rounded-2xl border bg-white px-5 py-4 shadow-sm hover:shadow transition";

const modules = [
  { id: "intro",    label: "Module 1", title: "Understanding Cybersecurity" },
  { id: "threats",  label: "Module 2", title: "Threats and Attacks" },
  { id: "safe",     label: "Module 3", title: "Safe Browsing" },
  { id: "devices",  label: "Module 4", title: "Securing Devices" },
  { id: "response", label: "Module 5", title: "Threat Response" },
  { id: "capstone", label: "Module 6", title: "Final Challenge" },
];

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">
          Welcome to the Cybersecurity Basics Course
        </h1>

        <button
          onClick={() => navigate("/lab3d")}
          className="rounded-xl bg-amber-500 px-5 py-3 text-white font-semibold shadow hover:bg-amber-600 transition"
        >
          Start Module
        </button>
      </div>

      {/* Progress (static UI only) */}
      <div className="mt-6">
        <label className="block text-sm font-medium text-slate-600 mb-2">
          Progress
        </label>
        <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 transition-all" style={{ width: "0%" }} />
        </div>
        <div className="mt-2 text-sm text-slate-700">0% complete</div>
      </div>

      {/* Modules grid (static) */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((m) => (
          <div key={m.id} className={card}>
            <div className="text-xs uppercase text-slate-500">{m.label}</div>
            <div className="mt-1 font-semibold text-slate-900">{m.title}</div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
                Not started
              </span>
              <Link to="/lab3d" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                Open
              </Link>
            </div>
          </div>
        ))}
      </div>

      
    </div>
  );
}
