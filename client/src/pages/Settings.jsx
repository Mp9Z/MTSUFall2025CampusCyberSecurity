import { useEffect, useState } from "react";
import { getUser, saveLogin, clearLogin } from "../authState";
import { useNavigate } from "react-router-dom";

function SectionCard({ title, desc, children, tone = "default" }) {
  const toneClasses =
    tone === "danger"
      ? "border-rose-800 bg-rose-950/50"
      : "border-slate-800 bg-slate-900/60";
  return (
    <section className={`rounded-2xl border ${toneClasses} p-5`}>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {desc && <p className="text-sm text-slate-400">{desc}</p>}
      </div>
      {children}
    </section>
  );
}

function ConfirmModal({ open, title, subtitle, confirmText, onConfirm, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-5">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {subtitle && <p className="mt-1 text-sm text-slate-300">{subtitle}</p>}
        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-600 px-4 py-2 text-slate-300 hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="rounded-lg bg-rose-600 px-4 py-2 font-semibold text-white hover:bg-rose-500"
          >
            {confirmText || "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getUser() || {});
  const [notifications, setNotifications] = useState(!!user?.notificationsEnabled);
  const [saving, setSaving] = useState(false);

  const [modalClear, setModalClear] = useState(false);
  const [modalDelete, setModalDelete] = useState(false);

  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const onAuthChanged = () => {
      const u = getUser() || {};
      setUser(u);
      setNotifications(!!u?.notificationsEnabled);
    };
    window.addEventListener("auth-changed", onAuthChanged);
    return () => window.removeEventListener("auth-changed", onAuthChanged);
  }, []);

  async function handleSave() {
    setSaving(true);
    setErr(null);
    setMsg(null);
    try {
      // Update settings in backend
      const resp = await fetch("http://127.0.0.1:5000/api/me/settings", {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationsEnabled: notifications }),
      });
      if (!resp.ok) throw new Error(`Settings update failed (${resp.status})`);
      const updated = await resp.json(); // expect { notificationsEnabled, ... }

      const local = getUser() || {};
      const merged = { ...local, ...updated };
      saveLogin(merged);
      setMsg("Settings saved.");
    } catch (e) {
      setErr(e.message || "Settings update error.");
    } finally {
      setSaving(false);
    }
  }

  async function confirmClearHistory() {
    setErr(null); setMsg(null);
    try {
      const resp = await fetch("http://127.0.0.1:5000/api/modules/clear-history", {
        method: "POST",
        credentials: "include",
      });
      if (!resp.ok) throw new Error(`Could not clear history (${resp.status})`);
      setMsg("Module history cleared.");
    } catch (e) {
      setErr(e.message || "Failed to clear history.");
    } finally {
      setModalClear(false);
    }
  }

  async function confirmDeleteAccount() {
    setErr(null); setMsg(null);
    try {
      const resp = await fetch("http://127.0.0.1:5000/api/me", {
        method: "DELETE",
        credentials: "include",
      });
      if (!resp.ok) throw new Error(`Delete failed (${resp.status})`);

      // Log out locally and redirect home
      clearLogin();
      navigate("/");
    } catch (e) {
      setErr(e.message || "Account deletion error.");
    } finally {
      setModalDelete(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto w-full max-w-4xl px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">Settings</h1>

        {(msg || err) && (
          <div
            className={`mb-6 rounded-xl border px-4 py-3 ${
              err
                ? "border-rose-800 bg-rose-950 text-rose-200"
                : "border-emerald-800 bg-emerald-950 text-emerald-200"
            }`}
          >
            {err || msg}
          </div>
        )}

        {/* Notifications */}
        <SectionCard
          title="Notifications"
          desc="Get an email when you earn a certificate or when important security announcements are posted."
        >
          <label className="inline-flex items-center gap-3">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="h-5 w-5 rounded border-slate-700 bg-slate-800 accent-indigo-600"
            />
            <span className="text-slate-200">Enable email notifications</span>
          </label>

          <div className="mt-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </SectionCard>

        <div className="h-6" />

        {/* Danger Zone */}
        <SectionCard
          title="Danger Zone"
          desc="These actions cannot be undone."
          tone="danger"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => setModalClear(true)}
              className="rounded-lg border border-amber-600 px-4 py-2 font-semibold text-amber-200 hover:bg-amber-900/30"
            >
              Clear Module History
            </button>

            <button
              onClick={() => setModalDelete(true)}
              className="rounded-lg bg-rose-600 px-4 py-2 font-semibold text-white hover:bg-rose-500"
            >
              Delete Account
            </button>
          </div>
        </SectionCard>
      </div>

      {/* Modals */}
      <ConfirmModal
        open={modalClear}
        title="Clear Module History?"
        subtitle="This will reset your lab/module progress. You can’t undo this."
        confirmText="Yes, clear history"
        onConfirm={confirmClearHistory}
        onClose={() => setModalClear(false)}
      />
      <ConfirmModal
        open={modalDelete}
        title="Delete Account?"
        subtitle="This permanently removes your account and data."
        confirmText="Yes, delete my account"
        onConfirm={confirmDeleteAccount}
        onClose={() => setModalDelete(false)}
      />
    </main>
  );
}
