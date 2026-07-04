"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CheckoutClient from "@/components/CheckoutClient";

function CheckoutInner() {
  const params = useSearchParams();

  const ref = params.get("ref") ?? "";
  const visa = params.get("visa") ?? "Dubai Visa";
  const fee = parseFloat(params.get("fee") ?? "0");
  const entry = params.get("entry") ?? new Date().toISOString();
  const email = params.get("email") ?? "";
  const names = (params.get("names") ?? "").split("|").filter(Boolean);
  const passports = (params.get("passports") ?? "").split("|").filter(Boolean);

  const applicants = names.map((name, i) => ({
    id: String(i),
    fullName: name,
    passportNumber: passports[i] ?? "—",
    createdAt: new Date().toISOString(),
  }));

  return (
    <CheckoutClient
      data={{
        referenceCode: ref,
        visaLabel: visa,
        totalFee: fee,
        intendedEntry: entry,
        email,
        phone: "",
        applicants,
      }}
    />
  );
}

export default function CheckoutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-10 px-4 bg-gray-50">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-gray-500 text-sm">Loading your order…</p>
            </div>
          </div>
        }>
          <CheckoutInner />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
