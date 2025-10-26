import React from "react";
import { useNavigate } from "react-router-dom";

const HEADER_H = "5rem";

function ProgressTile({ title, value = "45%", done = false }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-200">{title}</span>
        {done ? (
          <span className="inline-flex items-center gap-1 text-xs text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-300" />
            Done
          </span>
        ) : (
          <span className="text-xs text-slate-400">In progress</span>
        )}
      </div>
      <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
        <div
          className={`h-2 rounded-full ${done ? "bg-emerald-400" : "bg-indigo-500/80"}`}
          style={{ width: done ? "100%" : value }}
        />
      </div>
    </div>
  );
}

function ModuleCard({ index, title, subtitle }) {
  return (
    <div className="relative rounded-xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm">
      <div className="text-xs text-slate-400 mb-1">Module {index}</div>
      <div className="text-slate-100 font-semibold leading-snug">{title}</div>
      <div className="text-slate-300 text-sm mt-0.5">{subtitle}</div>
    </div>
  );
}

function DotConnector() {
  return (
    <div className="hidden md:flex items-center justify-center px-2">
      <div className="w-10 border-t border-dashed border-slate-700" />
    </div>
  );
}

export default function CourseIntroPage() {
  const navigate = useNavigate();

  return (
    <main className="bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-6" style={{ ["--header-h"]: HEADER_H }}>
        <section className="min-h-[calc(100dvh-var(--header-h))] flex items-center justify-center py-10">
          <div className="grid w-full grid-cols-1 gap-12 md:grid-cols-2 items-center mt-20">
            {/* Left: Title + CTA */}
            <div className="max-w-xl">
              <h1 className="text-4xl/tight sm:text-5xl font-extrabold tracking-tight">
                Welcome to the{" "}
                <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
                  Cybersecurity Basics
                </span>{" "}
                Course
              </h1>

              <button
                type="button"
                onClick={() => navigate("/lab3d")}
                className="mt-8 inline-flex items-center rounded-xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm ring-1 ring-inset ring-indigo-400/30 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/40"
              >
                Start Module
              </button>
            </div>

            {/* Right: Progress tiles */}
            <div className="max-w-md md:justify-self-end w-full space-y-4">
              <ProgressTile title="Reading" done />
              <ProgressTile title="Quiz" value="30%" />
            </div>

            {/* Modules rail */}
            <div className="md:col-span-2">
              <div className="mt-12 flex flex-col md:flex-row md:items-stretch gap-4 md:gap-3 py-16">
                <ModuleCard index={1} title="Foundations of Cybersecurity" subtitle="Core principles & frameworks" />
                <DotConnector />
                <ModuleCard index={2} title="Threat Analysis and Modeling" subtitle="Identify, assess, prioritize threats" />
                <DotConnector />
                <ModuleCard index={3} title="Emerging Threats and Trends" subtitle="Phishing, Malware, Exploits" />
                <DotConnector />
                <ModuleCard index={4} title="Contextual and Adaptive Security" subtitle="Dynamic defenses, situational response" />
                <DotConnector />
                <ModuleCard index={6} title="Hands-On Practice and Awareness" subtitle="Practical skills, real-world application" />
              </div>

              <div className="mt-30 border-t border-slate-800/60 pt-4 ">
                <p className="text-slate-300 text-sm">
                  <span className="font-semibold text-slate-100 m">HartComputing</span> – Based in Nashville.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
