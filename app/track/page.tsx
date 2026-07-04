"use client";
import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { STATUS_COPY, VISA_TYPES } from "@/lib/visa";
import { Search, Download, CheckCircle2, Clock, XCircle, AlertCircle, Mail, Phone } from "lucide-react";

interface Applicant { id: string; fullName: string; passportNumber: string; nationality: string; dateOfBirth: string; gender: string; }
interface ApplicationResult {
  id: string; referenceCode: string; status: keyof typeof STATUS_COPY;
  visaType: string; intendedEntry: string;
  email: string; phone: string; totalFee: number;
  statusNote: string | null; visaPdfUrl: string | null;
  createdAt: string; updatedAt: string; applicants: Applicant[];
}

const STATUS_ICON: Record<string, React.ReactNode> = {
  SUBMITTED: <Clock className="h-10 w-10 text-blue-500" />,
  PROCESSING: <Clock className="h-10 w-10 text-amber-500" />,
  APPROVED: <CheckCircle2 className="h-10 w-10 text-green-600" />,
  REJECTED: <XCircle className="h-10 w-10 text-red-500" />,
};

function TrackForm() {
  const sp = useSearchParams();
  const [ref, setRef] = useState(sp.get("ref") ?? "");
  const [result, setResult] = useState<ApplicationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const urlRef = sp.get("ref");
    if (urlRef) { setRef(urlRef); fetchStatus(urlRef); }
    if (sp.get("success") === "true") setShowSuccess(true);
  }, [sp]);

  const fetchStatus = async (code: string) => {
    setLoading(true); setError(null); setResult(null);
    try {
      const res = await fetch(`/api/applications/${encodeURIComponent(code.trim().toUpperCase())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Application not found.");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch status.");
    } finally { setLoading(false); }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(false);
    if (ref.trim()) fetchStatus(ref.trim());
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Success banner */}
      {showSuccess && (
        <div className="border border-green-300 bg-green-50 rounded-lg p-4 flex gap-3 text-sm">
          <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-green-800">Application Submitted Successfully!</p>
            <p className="text-green-700 text-xs mt-0.5">
              Your reference code is shown below. Save it to track your visa status.
            </p>
          </div>
        </div>
      )}

      {/* Search box */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 md:p-6 shadow-sm">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Enter Reference Code (e.g. UAE-2026-XXXXXX)"
              value={ref}
              onChange={(e) => setRef(e.target.value)}
              className="pl-9 font-mono text-sm h-11 w-full border rounded border-gray-300"
            />
          </div>
          <button
            disabled={loading}
            className="h-11 px-6 md:px-8 rounded text-white font-bold text-sm tracking-wide whitespace-nowrap"
            style={{ background: "#2e7d32" }}
          >
            {loading ? "Checking..." : "Track"}
          </button>
        </form>

        {error && (
          <div className="mt-4 flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">
            <AlertCircle className="h-4 w-4 flex-shrink-0" /> {error}
          </div>
        )}
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          {/* Status card */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="px-4 py-3" style={{ background: "#2e7d32" }}>
              <span className="text-white font-bold text-sm uppercase tracking-wide">Application Status</span>
            </div>
            <div className="p-6 flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex flex-col items-center gap-2 sm:border-r border-gray-100 sm:pr-6 sm:min-w-[140px]">
                {STATUS_ICON[result.status] ?? <Clock className="h-10 w-10 text-gray-400" />}
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${STATUS_COPY[result.status]?.tone}`}
                >
                  {STATUS_COPY[result.status]?.label ?? result.status}
                </span>
                <span className="font-mono text-xs text-gray-400">{result.referenceCode}</span>
              </div>

              <div className="flex-1 space-y-3">
                <p className="text-sm text-gray-700 leading-relaxed">
                  {STATUS_COPY[result.status]?.desc}
                </p>
                {result.statusNote && (
                  <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded p-3 leading-relaxed">
                    <strong>Note from processing team:</strong> {result.statusNote}
                  </div>
                )}
                <p className="text-xs text-gray-400">
                  Last updated: {new Date(result.updatedAt).toLocaleString()}
                </p>

                {/* eVisa download */}
                {result.status === "APPROVED" && (
                  <a
                    href={result.visaPdfUrl ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-green inline-flex items-center gap-2 text-xs"
                  >
                    <Download className="h-4 w-4" /> Download eVisa PDF
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Application details */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="px-4 py-3" style={{ background: "#2e7d32" }}>
              <span className="text-white font-bold text-sm uppercase tracking-wide">Application Details</span>
            </div>
            <div className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-[15px]">
              <Detail label="Visa Type" value={VISA_TYPES.find((v) => v.value === result.visaType)?.label ?? result.visaType} />
              <Detail label="Entry Date" value={new Date(result.intendedEntry).toLocaleDateString()} />
              <Detail label="Total Paid" value={`$${result.totalFee} USD`} />
              <Detail label="Email" value={result.email} />
              <Detail label="Phone" value={result.phone} />
            </div>
          </div>

          {/* Applicants table */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="px-4 py-3" style={{ background: "#2e7d32" }}>
              <span className="text-white font-bold text-sm uppercase tracking-wide">
                Applicants ({result.applicants.length})
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-gray-600">#</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">Full Name</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">Passport No.</th>
                    <th className="px-4 py-3 font-semibold text-gray-600">Gender</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {result.applicants.map((a, i) => (
                    <tr key={a.id}>
                      <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                      <td className="px-4 py-3 font-medium text-gray-800">{a.fullName}</td>
                      <td className="px-4 py-3 font-mono text-gray-600">{a.passportNumber}</td>
                      <td className="px-4 py-3 text-gray-600">{a.gender}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
      <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-gray-800 font-medium">{value}</p>
    </div>
  );
}

export default function TrackPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow bg-gray-50 py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black mb-3" style={{ color: "#1c2237" }}>
              Track Application Status
            </h1>
            <p className="text-gray-500 text-sm font-medium">
              Enter your Reference ID (e.g. UAE-2024-XXXXXX) to check the current status of your visa.
            </p>
          </div>
          <Suspense fallback={<p className="text-center text-gray-400 text-sm">Loading...</p>}>
            <TrackForm />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
