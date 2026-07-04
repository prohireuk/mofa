"use client";
import Link from "next/link";
import { useState } from "react";
import { VISA_TYPES } from "@/lib/visa";

export default function VisaTabs() {
  const [active, setActive] = useState(0);
  const v = VISA_TYPES[active];

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
      {/* Tab bar */}
      <div className="flex overflow-x-auto border-b border-gray-200">
        {VISA_TYPES.map((vt, i) => (
          <button
            key={vt.value}
            onClick={() => setActive(i)}
            className={`flex-shrink-0 px-4 py-3 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer border-b-2 ${active === i
                ? "border-green-700 text-green-700 bg-green-50"
                : "border-transparent text-gray-600 hover:text-green-700 hover:bg-gray-50"
              }`}
          >
            {vt.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="p-6 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-3">
          <h3 className="font-bold text-base" style={{ color: "#2e7d32" }}>
            {v.label}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">{v.blurb}</p>

          <div className="space-y-1 text-sm text-gray-700">
            <p><strong>Validity:</strong> {v.validity}</p>
            <p><strong>Stay Period:</strong> {v.stay}</p>
            <p><strong>Processing Time:</strong> {v.processing}</p>
          </div>

          <div className="text-xs text-gray-500 bg-gray-50 border border-gray-200 rounded p-3 mt-2">
            <strong>Note:</strong> Valid across all UAE emirates, namely Dubai, Abu Dhabi, Ajman,
            Sharjah, Fujairah, Ras Al Khaimah and Umm Al Quwain.
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 border-l border-gray-100 pl-6">
          <Link
            href={`/apply?visaType=${v.value}`}
            className="btn-green text-sm px-6 py-2.5 text-center"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </div>
  );
}
