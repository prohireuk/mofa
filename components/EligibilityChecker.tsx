"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { COUNTRIES } from "@/lib/visa";

export default function EligibilityChecker() {
  const router = useRouter();
  const [nationality, setNationality] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (nationality) params.set("nationality", nationality);
    router.push(`/apply?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col sm:flex-row gap-3 items-end">
        {/* Citizen of */}
        <div className="flex-1">
          <label className="block text-sm font-bold text-white mb-2 uppercase tracking-wider">
            I am a Citizen of
          </label>
          <div className="relative">
            <select
              required
              value={nationality}
              onChange={(e) => setNationality(e.target.value)}
              className="w-full h-12 md:h-14 px-4 pr-8 text-sm md:text-base bg-white text-gray-800 border-none outline-none appearance-none rounded-sm"
            >
              <option value="" disabled>Select</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">▼</div>
          </div>
        </div>

        {/* GO button */}
        <button
          type="submit"
          className="h-12 md:h-14 px-8 md:px-10 font-black text-white text-sm md:text-base tracking-widest rounded-sm flex items-center justify-center flex-shrink-0"
          style={{ background: "#bf0000" }}
        >
          GO
        </button>
      </div>
    </form>
  );
}

