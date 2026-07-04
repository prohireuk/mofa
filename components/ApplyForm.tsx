"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { VISA_TYPES, COUNTRIES } from "@/lib/visa";
import { Plus, Trash2, Upload, AlertCircle, CheckCircle2 } from "lucide-react";

const COUNTRY_CODES = [
  { code: "+1", name: "USA/Canada (+1)" },
  { code: "+44", name: "UK (+44)" },
  { code: "+91", name: "India (+91)" },
  { code: "+92", name: "Pakistan (+92)" },
  { code: "+971", name: "UAE (+971)" },
  { code: "+966", name: "Saudi Arabia (+966)" },
  { code: "+20", name: "Egypt (+20)" },
  { code: "+234", name: "Nigeria (+234)" },
  { code: "+254", name: "Kenya (+254)" },
  { code: "+27", name: "South Africa (+27)" },
  { code: "+61", name: "Australia (+61)" },
  { code: "+49", name: "Germany (+49)" },
  { code: "+33", name: "France (+33)" },
  { code: "+86", name: "China (+86)" },
  { code: "+63", name: "Philippines (+63)" },
  { code: "+880", name: "Bangladesh (+880)" },
  { code: "+94", name: "Sri Lanka (+94)" },
  { code: "+90", name: "Turkey (+90)" },
];

const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const YEARS = Array.from({ length: 80 }, (_, i) => String(new Date().getFullYear() - 18 - i));

interface Applicant {
  firstName: string;
  lastName: string;
  gender: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  passportNumber: string;
  passportIssueDate: string;
  passportExpiry: string;
  passportScan: File | null;
  photo: File | null;
}

const blankApplicant = (): Applicant => ({
  firstName: "",
  lastName: "",
  gender: "",
  dobDay: "",
  dobMonth: "",
  dobYear: "",
  passportNumber: "",
  passportIssueDate: "",
  passportExpiry: "",
  passportScan: null,
  photo: null,
});

export default function ApplyForm({
  initialNationality = "",
  initialVisaType = "TOURIST_30_SINGLE",
}: {
  initialNationality?: string;
  initialVisaType?: string;
}) {
  const router = useRouter();

  // Step 1 fields
  const [nationality, setNationality] = useState(initialNationality);
  const [visaType, setVisaType] = useState(initialVisaType);
  const [currentAddress, setCurrentAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  const [intendedEntry, setIntendedEntry] = useState("");

  // Applicants
  const [applicants, setApplicants] = useState<Applicant[]>([blankApplicant()]);

  // Submission
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);

  const selectedVisa = VISA_TYPES.find((v) => v.value === visaType) ?? VISA_TYPES[0];
  const totalFee = selectedVisa.price * applicants.length;

  const updateApplicant = (idx: number, field: keyof Applicant, value: any) => {
    setApplicants((prev) => prev.map((a, i) => (i === idx ? { ...a, [field]: value } : a)));
  };

  const addApplicant = () => {
    if (applicants.length < 6) setApplicants((p) => [...p, blankApplicant()]);
  };

  const removeApplicant = (idx: number) => {
    if (applicants.length > 1) setApplicants((p) => p.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) { setError("Please accept the terms and conditions to proceed."); return; }
    setError(null);
    setSubmitting(true);

    const fd = new FormData();
    fd.append("visaType", visaType);
    fd.append("nationality", nationality);
    fd.append("intendedEntry", intendedEntry);
    fd.append("email", email);
    fd.append("phone", `${countryCode}${mobile}`);
    fd.append("totalFee", totalFee.toString());
    fd.append("applicantsCount", applicants.length.toString());

    applicants.forEach((app, idx) => {
      fd.append(`applicants[${idx}][fullName]`, `${app.firstName} ${app.lastName}`.trim());
      fd.append(`applicants[${idx}][passportNumber]`, app.passportNumber);
      const dob = `${app.dobYear}-${String(MONTHS.indexOf(app.dobMonth) + 1).padStart(2, "0")}-${app.dobDay}`;
      fd.append(`applicants[${idx}][dateOfBirth]`, dob);
      fd.append(`applicants[${idx}][gender]`, app.gender);
      if (app.passportScan) fd.append(`passportScan_${idx}`, app.passportScan);
      if (app.photo) fd.append(`photo_${idx}`, app.photo);
    });

    try {
      const res = await fetch("/api/applications", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to submit");

      // Encode checkout data in URL so the checkout page needs no DB round-trip
      const params = new URLSearchParams({
        ref: data.referenceCode,
        visa: selectedVisa.label,
        fee: totalFee.toString(),
        entry: intendedEntry,
        email,
        names: applicants.map((a) => `${a.firstName} ${a.lastName}`.trim()).join("|"),
        passports: applicants.map((a) => a.passportNumber).join("|"),
      });
      router.push(`/checkout?${params.toString()}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-0">
      {/* Important note */}
      <div className="border border-yellow-300 bg-yellow-50 rounded p-3 mb-6 text-xs text-yellow-800 font-semibold text-center">
        ⚠ Important Note: This visa is valid across all UAE emirates, namely Dubai, Abu Dhabi, Ajman,
        Sharjah, Fujairah, Ras Al Khaimah and Umm Al Quwain.
      </div>

      {/* ── SECTION: Trip Details ───────────────────────── */}
      <SectionHeader label="Trip Details" />
      <div className="bg-white border border-gray-200 border-t-0 p-8 grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
        <div>
          <label className="form-label">Select Nationality *</label>
          <select required value={nationality} onChange={(e) => setNationality(e.target.value)}>
            <option value="" disabled>Nationality</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="form-label">Select Entry Type *</label>
          <select required value={visaType} onChange={(e) => setVisaType(e.target.value)}>
            {VISA_TYPES.map((v) => (
              <option key={v.value} value={v.value}>{v.label} — ${v.price} USD</option>
            ))}
          </select>
        </div>
        <div>
          <label className="form-label">Intended Date of Entry *</label>
          <input
            required
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={intendedEntry}
            onChange={(e) => setIntendedEntry(e.target.value)}
          />
        </div>
      </div>

      {/* ── SECTION: Contact Details ─────────────────────── */}
      <SectionHeader label="Contact Details" />
      <div className="bg-white border border-gray-200 border-t-0 p-8 grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="md:col-span-3">
          <label className="form-label">Current Address *</label>
          <input
            required
            type="text"
            placeholder="Where you are currently staying"
            value={currentAddress}
            onChange={(e) => setCurrentAddress(e.target.value)}
          />
        </div>
        <div>
          <label className="form-label">City *</label>
          <input required type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
        </div>
        <div>
          <label className="form-label">State / Province *</label>
          <input required type="text" placeholder="State" value={state} onChange={(e) => setState(e.target.value)} />
        </div>
        <div>
          <label className="form-label">Zipcode / Pincode</label>
          <input type="text" placeholder="Zipcode / Pincode" value={zipcode} onChange={(e) => setZipcode(e.target.value)} />
        </div>
        <div>
          <label className="form-label">Email Address *</label>
          <input required type="email" placeholder="email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="form-label">Country Code *</label>
          <select required value={countryCode} onChange={(e) => setCountryCode(e.target.value)}>
            {COUNTRY_CODES.map((cc) => (
              <option key={cc.code} value={cc.code}>{cc.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="form-label">Mobile Number *</label>
          <div className="relative">
            <input required type="tel" placeholder="Mobile Number" value={mobile} onChange={(e) => setMobile(e.target.value)} className="pr-8" />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">📞</span>
          </div>
        </div>
      </div>

      {/* ── APPLICANTS ────────────────────────────────────── */}
      {applicants.map((app, idx) => (
        <div key={idx}>
          {/* Passport details header */}
          <div className="flex items-center justify-between px-6 py-4" style={{ background: "#2e7d32" }}>
            <span className="text-white font-bold text-[15px] tracking-wide">
              {idx === 0 ? "Passport Details" : `Applicant #${idx + 1} — Passport Details`}
            </span>
            {idx > 0 && (
              <button type="button" onClick={() => removeApplicant(idx)} className="text-red-200 hover:text-white text-xs flex items-center gap-1 cursor-pointer">
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            )}
          </div>

          <div className="bg-white border border-gray-200 border-t-0 p-8 grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="form-label">First Name *</label>
              <input required type="text" placeholder="First Name" value={app.firstName} onChange={(e) => updateApplicant(idx, "firstName", e.target.value)} />
            </div>
            <div>
              <label className="form-label">Last Name *</label>
              <input required type="text" placeholder="Last Name" value={app.lastName} onChange={(e) => updateApplicant(idx, "lastName", e.target.value)} />
            </div>
            <div>
              <label className="form-label">Gender *</label>
              <select required value={app.gender} onChange={(e) => updateApplicant(idx, "gender", e.target.value)}>
                <option value="" disabled>Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Date of birth */}
            <div>
              <label className="form-label">Date of Birth *</label>
              <div className="grid grid-cols-3 gap-2">
                <select required value={app.dobDay} onChange={(e) => updateApplicant(idx, "dobDay", e.target.value)}>
                  <option value="" disabled>Day</option>
                  {DAYS.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
                <select required value={app.dobMonth} onChange={(e) => updateApplicant(idx, "dobMonth", e.target.value)}>
                  <option value="" disabled>Month</option>
                  {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
                <select required value={app.dobYear} onChange={(e) => updateApplicant(idx, "dobYear", e.target.value)}>
                  <option value="" disabled>Year</option>
                  {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="form-label">Passport Number *</label>
              <input required type="text" placeholder="A0000000" value={app.passportNumber} onChange={(e) => updateApplicant(idx, "passportNumber", e.target.value)} />
            </div>
            <div>
              <label className="form-label">Passport Issue Date *</label>
              <input required type="date" value={app.passportIssueDate} onChange={(e) => updateApplicant(idx, "passportIssueDate", e.target.value)} />
            </div>

            <div>
              <label className="form-label">Passport Expiry Date *</label>
              <input required type="date" value={app.passportExpiry} onChange={(e) => updateApplicant(idx, "passportExpiry", e.target.value)} />
            </div>

            {/* File uploads — side by side */}
            <div>
              <label className="form-label">Colored Passport Copy</label>
              <label className="border border-dashed border-gray-300 rounded bg-gray-50 p-4 flex flex-col items-center cursor-pointer hover:border-green-600 transition-colors relative h-[76px] justify-center">
                <Upload className="h-5 w-5 text-gray-400 mb-1" />
                <span className="text-xs text-gray-500 text-center">
                  {app.passportScan ? app.passportScan.name : "Choose File · JPG / PNG / PDF"}
                </span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => updateApplicant(idx, "passportScan", e.target.files?.[0] ?? null)}
                />
              </label>
            </div>

            <div>
              <label className="form-label">Colored Photograph</label>
              <label className="border border-dashed border-gray-300 rounded bg-gray-50 p-4 flex flex-col items-center cursor-pointer hover:border-green-600 transition-colors relative h-[76px] justify-center">
                <Upload className="h-5 w-5 text-gray-400 mb-1" />
                <span className="text-xs text-gray-500 text-center">
                  {app.photo ? app.photo.name : "Choose File · White background (JPG/PNG)"}
                </span>
                <input
                  type="file"
                  accept=".jpg,.jpeg,.png"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => updateApplicant(idx, "photo", e.target.files?.[0] ?? null)}
                />
              </label>
            </div>

            {/* Disclaimer note */}
            <div className="md:col-span-3 text-[13px] text-gray-600 leading-relaxed">
              <span className="font-bold text-red-600">Note: </span>
              Upload of passport and photograph are not mandatory to complete the visa application
              form. You can provide us these documents later also on email:{" "}
              <a href="mailto:contact@instadubaivisa.com" className="underline" style={{ color: "#2e7d32" }}>
                contact@instadubaivisa.com
              </a>{" "}
              or on WhatsApp{" "}
              <a href="https://api.whatsapp.com/send?phone=254794637982" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "#2e7d32" }}>
                +254 794 637 982
              </a>
            </div>
          </div>
        </div>
      ))}


      {/* Add traveler */}
      {applicants.length < 6 && (
        <div className="bg-white border border-gray-200 border-t-0 px-6 py-3">
          <button
            type="button"
            onClick={addApplicant}
            className="flex items-center gap-2 text-sm font-semibold cursor-pointer hover:opacity-80 transition-opacity"
            style={{ color: "#2e7d32" }}
          >
            <Plus className="h-4 w-4" /> Add Another Applicant
          </button>
        </div>
      )}

      {/* ── ORDER SUMMARY + SUBMIT ────────────────────────── */}
      <div className="bg-white border border-gray-200 border-t-0 p-6 space-y-5">
        {/* Fee summary */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex justify-between items-center">
          <div className="text-sm">
            <p className="font-semibold text-gray-800">{selectedVisa.label}</p>
            <p className="text-gray-500 text-xs">{applicants.length} applicant(s) × ${selectedVisa.price} USD</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Total</p>
            <p className="text-2xl font-black" style={{ color: "#e8502a" }}>${totalFee} <span className="text-xs font-normal text-gray-400">USD</span></p>
          </div>
        </div>

        {/* Terms checkbox */}
        <label className="flex items-start gap-3 cursor-pointer text-sm text-gray-600">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 w-4 h-4 flex-shrink-0"
            style={{ width: "16px", height: "16px" }}
          />
          <span>
            I agree to the{" "}
            <span className="font-semibold" style={{ color: "#2e7d32" }}>terms and conditions</span>{" "}
            and confirm that all provided details are accurate and match the official passport documents.
          </span>
        </label>

        {error && (
          <div className="flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded p-3">
            <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-green w-full py-3.5 text-sm disabled:opacity-60"
        >
          {submitting ? "Submitting Application..." : `Submit Application`}
        </button>

        <p className="text-center text-xs text-gray-400">
          🔒 Secured with 256-bit SSL encryption · Visa fee is processed after submission
        </p>
      </div>
    </form>
  );
}

function SectionHeader({ label }: { label: string }) {
  return (
    <div className="px-6 py-4" style={{ background: "#2e7d32" }}>
      <span className="text-white font-bold text-[15px] tracking-wide">{label}</span>
    </div>
  );
}
