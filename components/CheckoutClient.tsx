"use client";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Edit2, Shield, CreditCard, Loader2 } from "lucide-react";
import Link from "next/link";

interface Applicant {
  id: string;
  fullName: string;
  passportNumber: string;
  createdAt: string;
}

interface CheckoutData {
  referenceCode: string;
  visaLabel: string;
  totalFee: number;
  intendedEntry: string;
  email: string;
  phone: string;
  applicants: Applicant[];
}

interface Props {
  data: CheckoutData;
}

export default function CheckoutClient({ data }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paymentFailed = searchParams.get("payment") === "failed";

  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(paymentFailed ? "Payment was not completed. Please try again." : null);

  const appliedDate = new Date(data.intendedEntry).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const handleFlutterwavePayment = async () => {
    setPaying(true);
    setError(null);
    try {
      const res = await fetch("/api/flutterwave/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ referenceCode: data.referenceCode }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to initiate payment");
      // Redirect to Flutterwave hosted payment page
      window.location.href = json.paymentUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment initiation failed. Please try again.");
      setPaying(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 px-4 py-10 md:py-14">

      {/* Page title */}
      <div className="text-center mb-4">
        <h1 className="text-3xl font-black" style={{ color: "#1c2237" }}>
          Complete Your Payment
        </h1>
        <p className="text-sm text-gray-500 mt-2">Review your order details before proceeding to payment</p>
      </div>

      {/* Main two-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ─── Left column (2/3 width) ─────────────────────── */}
        <div className="lg:col-span-2 space-y-8">

          {/* Order Summary */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="p-8 border-b border-gray-100">
              <SectionTitle>Order Summary</SectionTitle>
              <div className="grid grid-cols-2 gap-6 mt-6 text-sm">
                <div>
                  <span className="text-gray-500 font-medium">Reference ID : </span>
                  <span className="font-bold text-gray-800">{data.referenceCode}</span>
                </div>
                <div>
                  <span className="text-gray-500 font-medium">Applied for : </span>
                  <span className="font-bold text-gray-800">{data.visaLabel}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Applicant Details */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="p-8">
              <SectionTitle>Applicant Details</SectionTitle>
              <div className="mt-6 overflow-x-auto rounded-md border border-gray-200">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr style={{ background: "#2e7d32" }}>
                      {["First Name", "Last Name", "Passport #", "Applied Date", "Action"].map((h) => (
                        <th key={h} className="px-5 py-4 text-left text-white font-semibold text-xs uppercase tracking-wide">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.applicants.map((a, i) => {
                      const nameParts = a.fullName.trim().split(" ");
                      const firstName = nameParts[0] ?? "—";
                      const lastName = nameParts.slice(1).join(" ") || "—";
                      return (
                        <tr key={a.id} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                          <td className="px-5 py-4 text-gray-700">{firstName}</td>
                          <td className="px-5 py-4 text-gray-700">{lastName}</td>
                          <td className="px-5 py-4 text-gray-700 font-mono">{a.passportNumber}</td>
                          <td className="px-5 py-4 text-gray-700">{appliedDate}</td>
                          <td className="px-5 py-4">
                            <Link
                              href={`/apply`}
                              className="flex items-center gap-1 font-semibold text-xs hover:opacity-80 transition-opacity"
                              style={{ color: "#2e7d32" }}
                            >
                              <Edit2 className="h-3 w-3" />
                              Edit
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm p-8">
            <div className="text-center mb-8">
              <h2 className="text-xl font-black" style={{ color: "#1c2237" }}>
                Select Payment Method
              </h2>
              <div className="w-12 h-1 rounded-full mx-auto mt-3" style={{ background: "#2e7d32" }} />
            </div>

            {error && (
              <div className="flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                {error}
              </div>
            )}

            {/* Flutterwave payment button */}
            <div className="flex flex-col items-center gap-5">
              <button
                id="btn-pay-flutterwave"
                onClick={handleFlutterwavePayment}
                disabled={paying}
                className="group relative overflow-hidden w-full max-w-sm rounded-xl text-white font-black text-base py-5 px-6 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, #f5a623 0%, #f7941d 50%, #e8840e 100%)" }}
              >
                {paying ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Redirecting to payment…
                  </>
                ) : (
                  <>
                    <FlutterwaveIcon />
                    Pay with Flutterwave
                  </>
                )}
              </button>

              {/* Accepted cards row */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-gray-400 font-medium">Accepted:</span>
                {["VISA", "MC", "AMEX", "Discover"].map((c) => (
                  <span
                    key={c}
                    className="text-[10px] font-bold px-2 py-1 rounded border border-gray-200 text-gray-500 bg-white"
                  >
                    {c}
                  </span>
                ))}
                <span className="text-xs text-gray-400">+ Mobile Money</span>
              </div>
            </div>
          </div>

          {/* Security note */}
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400 pb-4">
            <Shield className="h-4 w-4" style={{ color: "#2e7d32" }} />
            <span>256-bit SSL encryption · PCI-DSS compliant · Your card details are never stored</span>
          </div>
        </div>

        {/* ─── Right column — Payment Details ──────────────── */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm sticky top-24">
            <div className="p-8 border-b border-gray-100">
              <SectionTitle>Payment Details</SectionTitle>
            </div>
            <div className="p-8 space-y-6">
              {/* Line item */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-gray-800">{data.visaLabel}</p>
                  <p className="text-xs text-gray-400 mt-1.5 leading-relaxed">
                    Inclusive of (Service Fee + Govt Fee + Applicable Taxes)
                  </p>
                </div>
                <span className="font-bold text-gray-800 whitespace-nowrap">${data.totalFee}</span>
              </div>

              {/* Additional service label */}
              <div>
                <p
                  className="text-[11px] font-bold uppercase tracking-wider"
                  style={{ color: "#2e7d32" }}
                >
                  Additional Service
                </p>
              </div>

              <div className="border-t border-gray-100 pt-6 flex items-center justify-between">
                <span className="font-black text-base text-gray-800">Total Amount</span>
                <span className="font-black text-xl" style={{ color: "#2e7d32" }}>
                  ${data.totalFee}
                </span>
              </div>

              {/* Pay button (mirrors left column) */}
              <button
                id="btn-pay-flutterwave-sidebar"
                onClick={handleFlutterwavePayment}
                disabled={paying}
                className="w-full rounded-lg py-4 text-white font-black text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 disabled:opacity-60 mt-3 shadow-md"
                style={{ background: "linear-gradient(135deg, #f5a623 0%, #e8840e 100%)" }}
              >
                {paying ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Processing…</>
                ) : (
                  <><CreditCard className="h-4 w-4" /> Pay ${data.totalFee} Now</>
                )}
              </button>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-2 pt-3">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0" style={{ color: "#2e7d32" }} />
                <span className="text-xs text-gray-400">100% Secure &amp; Trusted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Helpers ─────────────────────────────────────────────── */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-black" style={{ color: "#1c2237" }}>
        {children}
      </h2>
      <div className="w-10 h-[3px] rounded-full mt-2" style={{ background: "#2e7d32" }} />
    </div>
  );
}

function FlutterwaveIcon() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5 fill-white" aria-hidden="true">
      <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm-1.5 20.5l-5-5 1.414-1.414L14.5 19.672l7.086-7.086L23 14l-8.5 8.5z" />
    </svg>
  );
}