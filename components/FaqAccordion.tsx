"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const FAQS = [
  {
    q: "Do I need a visa to enter Dubai?",
    a: "Most nationalities require an entry visa to enter Dubai and the UAE. GCC nationals and some other nationalities are exempt. For all other countries, a pre-arranged eVisa is required before travel.",
  },
  {
    q: "How do I apply for Dubai tourist visa?",
    a: "Select your nationality and departure country on our homepage, choose a visa type, fill the applicant form, upload your passport copy and photo, pay online, and submit. Your approved eVisa arrives by email as a PDF.",
  },
  {
    q: "How long can I stay in UAE?",
    a: "This depends on your visa type — 14, 30, or 60 days for tourist visas, or 96 hours for transit. The stay is counted from your date of entry.",
  },
  {
    q: "What should I check before travelling to Dubai?",
    a: "Keep all travel documents ready for immigration verification. Always carry your passport while travelling within Dubai. Be aware of the general rules of conduct in public places in UAE.",
  },
  {
    q: "What is the validity period of UAE Visa?",
    a: "All UAE tourist visas are valid for 60 days from the date of issue. The stay duration (14, 30, or 60 days) begins from the date you enter the UAE.",
  },
  {
    q: "Do I have to submit my passport for stamping of the Dubai visa?",
    a: "No. The Dubai eVisa is entirely electronic. You do not need to submit your original passport or appear in person. Your approved visa is sent directly to your email as a PDF.",
  },
  {
    q: "How many days prior to travel can I apply for a Dubai Tourist Visa?",
    a: "You can apply up to 60 days before your intended travel date. We recommend applying at least 5-7 working days before your departure to account for any processing delays.",
  },
];

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {FAQS.map((faq, i) => (
        <div key={i} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <span>{faq.q}</span>
            {open === i
              ? <ChevronUp className="h-4 w-4 text-green-700 flex-shrink-0" />
              : <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />
            }
          </button>
          {open === i && (
            <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100">
              <p className="pt-3">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
