import { useEffect, useMemo, useState } from "react";
import { getUser, saveLogin } from "../authState";

function SectionCard({ title, desc, children }) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {desc && <p className="text-sm text-slate-400">{desc}</p>}
      </div>
      {children}
    </section>
  );
}

export default function Account() {
  const [user, setUser] = useState(() => getUser() || {});
  const [name, setName] = useState(user?.name || "");
  const [email] = useState(user?.email || ""); // read-only in this example
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl || "");
  const [photoFile, setPhotoFile] = useState(null);
  const [savingProfile, setSavingProfile] = useState(false);

  // Password
  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [newPw2, setNewPw2] = useState("");
  const [savingPw, setSavingPw] = useState(false);

  // Alerts
  const [msg, setMsg] = useState(null);
  const [err, setErr] = useState(null);

  // Preview image for chosen file
  const previewUrl = useMemo(() => {
    if (!photoFile) return photoUrl || "";
    return URL.createObjectURL(photoFile);
  }, [photoFile, photoUrl]);

  useEffect(() => {
    // If local user changes elsewhere, refresh
    const onAuthChanged = () => {
      const u = getUser() || {};
      setUser(u);
      setName(u.name || "");
      setPhotoUrl(u.photoUrl || "");
    };
    window.addEventListener("auth-changed", onAuthChanged);
    return () => window.removeEventListener("auth-changed", onAuthChanged);
  }, []);

  async function handleSaveProfile(e) {
    e.preventDefault();
    setErr(null);
    setMsg(null);
    setSavingProfile(true);

    try {
      // --- Example: send multipart to update name + optional photo ---
      // Adjust to your Flask routes as needed
      const form = new FormData();
      form.append("name", name);
      if (photoFile) form.append("photo", photoFile);

      const resp = await fetch("http://127.0.0.1:5000/api/me", {
        method: "PATCH",
        credentials: "include",
        body: form,
      });

      if (!resp.ok) throw new Error(`Profile update failed (${resp.status})`);
      const updated = await resp.json(); // expect { name, email, photoUrl, ... }

      // Update local auth user so Header refreshes
      const local = getUser() || {};
      const merged = { ...local, ...updated };
      saveLogin(merged);
      setMsg("Profile updated successfully.");
      setPhotoFile(null);
    } catch (e) {
      setErr(e.message || "Profile update error.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleChangePassword(e) {
    e.preventDefault();
    setErr(null);
    setMsg(null);

    if (!oldPw || !newPw || !newPw2) {
      setErr("Please fill in all password fields.");
      return;
    }
    if (newPw !== newPw2) {
      setErr("New passwords do not match.");
      return;
    }
    setSavingPw(true);
    try {
      const resp = await fetch("http://127.0.0.1:5000/api/auth/change-password", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword: oldPw, newPassword: newPw }),
      });
      if (!resp.ok) throw new Error(`Password change failed (${resp.status})`);
      setMsg("Password changed successfully.");
      setOldPw(""); setNewPw(""); setNewPw2("");
    } catch (e) {
      setErr(e.message || "Password change error.");
    } finally {
      setSavingPw(false);
    }
  }

  async function handleDownloadCertificate() {
    setErr(null);
    setMsg(null);
    try {
      const resp = await fetch("http://127.0.0.1:5000/api/certificates/latest", {
        method: "GET",
        credentials: "include",
      });
      if (!resp.ok) throw new Error(`No certificate available (${resp.status})`);
      const blob = await resp.blob();

      // Trigger browser download
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      // You can personalize filename
      a.download = `certificate-${user?.name?.replace(/\s+/g, "_") || "user"}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      setMsg("Certificate downloaded.");
    } catch (e) {
      setErr(e.message || "Could not download certificate.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto w-full max-w-4xl px-6 py-8">
        <h1 className="text-2xl font-bold mb-6">My Account</h1>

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

        {/* Profile */}
        <SectionCard
          title="Profile"
          desc="Update your name and profile picture."
        >
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="flex items-start gap-4">
              {/* Avatar preview */}
              <div className="shrink-0">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Profile"
                    className="h-20 w-20 rounded-full object-cover ring-2 ring-slate-700"
                  />
                ) : (
                  <div className="h-20 w-20 rounded-full bg-indigo-700 flex items-center justify-center text-xl font-semibold">
                    {(user?.name?.[0] || "U").toUpperCase()}
                  </div>
                )}
              </div>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm text-slate-300">Name</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Your name"
                    required
                  />
                </label>

                <label className="block">
                  <span className="text-sm text-slate-300">Email</span>
                  <input
                    value={email}
                    readOnly
                    className="mt-1 w-full rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-slate-400"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="text-sm text-slate-300">Profile Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                    className="mt-1 block w-full text-sm text-slate-300 file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-indigo-500"
                  />
                  {photoUrl && !photoFile && (
                    <p className="mt-1 text-xs text-slate-400">
                      Current: <span className="underline">{photoUrl}</span>
                    </p>
                  )}
                </label>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={savingProfile}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
              >
                {savingProfile ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </form>
        </SectionCard>

        {/* Password */}
        <div className="h-6" />
        <SectionCard
          title="Change Password"
          desc="Use a strong password you haven't used elsewhere."
        >
          <form onSubmit={handleChangePassword} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="text-sm text-slate-300">Current Password</span>
              <input
                type="password"
                value={oldPw}
                onChange={(e) => setOldPw(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-300">New Password</span>
              <input
                type="password"
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </label>
            <label className="block">
              <span className="text-sm text-slate-300">Confirm New Password</span>
              <input
                type="password"
                value={newPw2}
                onChange={(e) => setNewPw2(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </label>

            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={savingPw}
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
              >
                {savingPw ? "Updating..." : "Change Password"}
              </button>
            </div>
          </form>
        </SectionCard>

        {/* Certificate */}
        <div className="h-6" />
        <SectionCard
          title="Certificate"
          desc="Download your latest completion certificate."
        >
          <button
            onClick={handleDownloadCertificate}
            className="rounded-lg border border-indigo-600 px-4 py-2 font-semibold text-indigo-200 hover:bg-indigo-900/40"
          >
            Download Certificate
          </button>
        </SectionCard>
      </div>
    </main>
  );
}
