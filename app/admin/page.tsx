"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { STATUS_COPY, VISA_TYPES } from "@/lib/visa";
import { Lock, LogOut, Search, ChevronRight, Clock, CheckCircle, XCircle, FileText, Upload, X } from "lucide-react";

interface Applicant {
  id: string; fullName: string; passportNumber: string;
  nationality: string; dateOfBirth: string; gender: string;
  passportScanUrl: string; photoUrl: string;
}
interface Application {
  id: string; referenceCode: string; status: keyof typeof STATUS_COPY;
  visaType: string; intendedEntry: string;
  email: string; phone: string; totalFee: number;
  statusNote: string | null; visaPdfUrl: string | null;
  createdAt: string; updatedAt: string; applicants: Applicant[];
}

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [applications, setApplications] = useState<Application[]>([]);
  const [filtered, setFiltered] = useState<Application[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selected, setSelected] = useState<Application | null>(null);
  const [dataLoading, setDataLoading] = useState(false);

  const [editStatus, setEditStatus] = useState("");
  const [editNote, setEditNote] = useState("");
  const [editPdf, setEditPdf] = useState<File | null>(null);
  const [updating, setUpdating] = useState(false);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => { setAuthed(d.authenticated); if (d.authenticated) fetchApps(); })
      .catch(() => setAuthed(false));
  }, []);

  useEffect(() => {
    let res = [...applications];
    if (statusFilter !== "ALL") res = res.filter((a) => a.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      res = res.filter((a) =>
        a.referenceCode.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.applicants.some((ap) => ap.fullName.toLowerCase().includes(q))
      );
    }
    setFiltered(res);
  }, [search, statusFilter, applications]);

  const fetchApps = async () => {
    setDataLoading(true);
    const res = await fetch("/api/admin/applications");
    if (res.ok) { const d = await res.json(); setApplications(d); setFiltered(d); }
    setDataLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setAuthLoading(true); setAuthError(null);
    const res = await fetch("/api/admin/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const d = await res.json();
    if (res.ok) { setAuthed(true); fetchApps(); } else { setAuthError(d.error ?? "Wrong password"); }
    setAuthLoading(false);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthed(false); setApplications([]);
  };

  const openApp = (app: Application) => {
    setSelected(app); setEditStatus(app.status); setEditNote(app.statusNote ?? ""); setEditPdf(null); setUpdateMsg(null);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault(); if (!selected) return; setUpdating(true); setUpdateMsg(null);
    const fd = new FormData();
    fd.append("status", editStatus); fd.append("statusNote", editNote);
    if (editPdf) fd.append("visaPdf", editPdf);
    const res = await fetch(`/api/admin/applications/${selected.id}`, { method: "PATCH", body: fd });
    const d = await res.json();
    if (res.ok) {
      setApplications((prev) => prev.map((a) => (a.id === selected.id ? { ...a, ...d } : a)));
      setSelected((prev) => prev ? { ...prev, ...d } : null);
      setUpdateMsg("✅ Application updated successfully.");
    } else { setUpdateMsg(`❌ ${d.error}`); }
    setUpdating(false);
  };

  const total = applications.length;
  const pending = applications.filter((a) => a.status === "SUBMITTED" || a.status === "PROCESSING").length;
  const approved = applications.filter((a) => a.status === "APPROVED").length;
  const rejected = applications.filter((a) => a.status === "REJECTED").length;

  // ── LOADING ──
  if (authed === null) return <div className="flex h-screen items-center justify-center text-gray-500 text-sm">Loading...</div>;

  // ── LOGIN ──
  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-8 w-full max-w-sm space-y-5">
          <div className="text-center">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xs font-black mx-auto mb-3" style={{ background: "#2e7d32" }}>
              UAE<br />VISA
            </div>
            <h1 className="text-xl font-black" style={{ color: "#1c2237" }}>Admin Login</h1>
            <p className="text-xs text-gray-500 mt-1">Control Desk Access Required</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="form-label flex items-center gap-1"><Lock className="h-3.5 w-3.5" /> Password</label>
              <input required type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {authError && <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded p-2">{authError}</p>}
            <button type="submit" disabled={authLoading} className="btn-green w-full py-3 disabled:opacity-50">
              {authLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ── DASHBOARD ──
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Admin nav */}
      <header className="bg-white border-b border-gray-200 shadow-sm px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[10px] font-black" style={{ background: "#2e7d32" }}>UAE</div>
          <div>
            <p className="font-bold text-sm" style={{ color: "#1c2237" }}>UAEVisa Admin</p>
            <p className="text-xs text-gray-400">Control Desk</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-red-600 border border-gray-200 hover:border-red-200 px-3 py-2 rounded transition-colors cursor-pointer">
          <LogOut className="h-3.5 w-3.5" /> Logout
        </button>
      </header>

      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-12 space-y-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Total Applications", value: total, icon: <FileText className="h-5 w-5 text-gray-400" /> },
            { label: "Pending Review", value: pending, icon: <Clock className="h-5 w-5 text-amber-500" /> },
            { label: "Approved", value: approved, icon: <CheckCircle className="h-5 w-5 text-green-600" /> },
            { label: "Rejected", value: rejected, icon: <XCircle className="h-5 w-5 text-red-500" /> },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-gray-200 rounded-xl p-6 flex items-center gap-4 shadow-sm">
              {s.icon}
              <div>
                <p className="text-2xl font-black" style={{ color: "#1c2237" }}>{s.value}</p>
                <p className="text-xs text-gray-500 font-semibold">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters + Table */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input type="text" placeholder="Search by ref, email, name..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 text-xs py-2" />
            </div>
            <div className="flex gap-2 flex-wrap">
              {["ALL", "SUBMITTED", "PROCESSING", "APPROVED", "REJECTED"].map((s) => (
                <button key={s} onClick={() => setStatusFilter(s)} className={`text-[10px] font-bold px-3 py-1.5 rounded border transition-colors cursor-pointer ${statusFilter === s ? "text-white border-transparent" : "text-gray-600 border-gray-200 bg-white hover:bg-gray-50"}`} style={statusFilter === s ? { background: "#2e7d32" } : undefined}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {dataLoading ? (
            <p className="text-center py-12 text-gray-400 text-sm">Loading applications...</p>
          ) : filtered.length === 0 ? (
            <p className="text-center py-12 text-gray-400 text-sm">No applications found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    {["Ref Code", "Email", "Visa Type", "Travelers", "Entry Date", "Status", "Action"].map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-gray-800">{app.referenceCode}</td>
                      <td className="px-4 py-3 text-gray-600">{app.email}</td>
                      <td className="px-4 py-3 text-gray-600">{VISA_TYPES.find((v) => v.value === app.visaType)?.label ?? app.visaType}</td>
                      <td className="px-4 py-3 text-gray-500">{app.applicants.length}</td>
                      <td className="px-4 py-3 text-gray-600">{new Date(app.intendedEntry).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${STATUS_COPY[app.status]?.tone}`}>
                          {STATUS_COPY[app.status]?.label ?? app.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => openApp(app)} className="flex items-center gap-1 text-xs font-bold cursor-pointer hover:underline" style={{ color: "#2e7d32" }}>
                          Review <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* ── DETAIL DRAWER ─────────────────────────────── */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-stretch justify-end bg-black/40">
          <div className="w-full max-w-xl bg-white shadow-2xl overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100" style={{ background: "#2e7d32" }}>
              <div>
                <p className="text-white font-bold text-sm">Application: {selected.referenceCode}</p>
                <p className="text-green-200 text-xs mt-0.5">{selected.email}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-white hover:text-green-200 cursor-pointer"><X className="h-5 w-5" /></button>
            </div>

            <div className="p-8 space-y-8 flex-grow">
              {/* Trip summary */}
              <div className="grid grid-cols-2 gap-6 text-xs">
                <Detail label="Visa Type" value={VISA_TYPES.find((v) => v.value === selected.visaType)?.label ?? selected.visaType} />
                <Detail label="Entry Date" value={new Date(selected.intendedEntry).toLocaleDateString()} />
                <Detail label="Fee Paid" value={`$${selected.totalFee} USD`} />
              </div>

              {/* Applicants */}
              <div>
                <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Applicants</p>
                <div className="space-y-3">
                  {selected.applicants.map((a, i) => (
                    <div key={a.id} className="border border-gray-200 rounded p-3 text-xs space-y-2">
                      <div className="flex justify-between font-bold text-gray-800">
                        <span>#{i + 1} {a.fullName}</span>
                        <span className="font-mono text-gray-500">{a.passportNumber}</span>
                      </div>
                      <div className="flex gap-3">
                        <a href={a.passportScanUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">📄 Passport Scan</a>
                        <a href={a.photoUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">🖼 Photo</a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Update form */}
              <form onSubmit={handleUpdate} className="space-y-4 border border-gray-200 rounded-lg p-4">
                <p className="text-xs font-bold text-gray-700 uppercase tracking-wide">Update Status</p>
                <div>
                  <label className="form-label">Immigration Decision</label>
                  <select value={editStatus} onChange={(e) => setEditStatus(e.target.value)}>
                    <option value="SUBMITTED">Submitted</option>
                    <option value="PROCESSING">Processing</option>
                    <option value="APPROVED">Approved</option>
                    <option value="REJECTED">Rejected</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Status Note / Reason</label>
                  <textarea rows={3} value={editNote} onChange={(e) => setEditNote(e.target.value)} placeholder="e.g. Approved. Download below." className="resize-none" />
                </div>
                {editStatus === "APPROVED" && (
                  <div>
                    <label className="form-label">Upload Approved eVisa PDF</label>
                    <label className="border border-dashed border-gray-300 rounded p-3 flex items-center gap-2 cursor-pointer hover:border-green-600">
                      <Upload className="h-4 w-4 text-gray-400" />
                      <span className="text-xs text-gray-500">{editPdf ? editPdf.name : "Click to upload PDF"}</span>
                      <input type="file" accept=".pdf" className="hidden" onChange={(e) => setEditPdf(e.target.files?.[0] ?? null)} />
                    </label>
                  </div>
                )}
                {updateMsg && <p className="text-xs font-semibold">{updateMsg}</p>}
                <button type="submit" disabled={updating} className="btn-green w-full py-2.5 text-sm disabled:opacity-50">
                  {updating ? "Saving..." : "Save & Update"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-gray-400 font-semibold uppercase tracking-wide text-[10px]">{label}</p>
      <p className="text-gray-800 font-medium mt-0.5">{value}</p>
    </div>
  );
}
