"use client";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const linksCol1 = [
    { label: "Types of Visa", href: "/#visa-types" },
    { label: "FAQs", href: "/#faq" },
    { label: "Blog", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Fujairah Visa", href: "#" },
    { label: "Ajman Visa", href: "#" },
    { label: "Abu Dhabi Visa", href: "#" },
    { label: "Eligible Countries", href: "#" },
    { label: "Dubai Visa Online", href: "#" },
    { label: "Dubai Visit Visa", href: "#" },
    { label: "UAE Visa", href: "#" },
  ];

  const linksCol2 = [
    { label: "Customer Reviews", href: "/#reviews" },
    { label: "Repeat Customer", href: "#" },
    { label: "Terms & Conditions", href: "#" },
    { label: "Contact Us", href: "/#faq" },
    { label: "Umm Al-Quwain Visa", href: "#" },
    { label: "Sharjah Visa", href: "#" },
    { label: "Ras Al-Khaimah Visa", href: "#" },
    { label: "Tourism in UAE", href: "#" },
    { label: "Dubai Visa for GCC Residents", href: "#" },
    { label: "Dubai Tourist Visa", href: "#" },
    { label: "Dubai Visa Price & Requirement", href: "#" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full text-white backdrop-blur-md" style={{ background: "rgba(192, 25, 25, 0.85)" }}>
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row border-b border-white/20">

        {/* Left Column */}
        <div className="w-full lg:w-[40%] lg:pr-10 lg:border-r border-white/20 mb-10 lg:mb-0 flex flex-col gap-6">

          {/* Logos */}
          <div className="flex justify-between items-start">
            <div
              className="w-14 h-14 rounded-full flex flex-col items-center justify-center border-4 shadow-md flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#8c0000,#bf0000)", borderColor: "#8c0000" }}
            >
              {/* Dhow boat icon */}
              <svg viewBox="0 0 40 30" className="w-7 h-7 fill-white opacity-90">
                <path d="M4 22 Q12 8 24 10 L36 10 L36 12 Q24 12 12 20 Z" />
                <path d="M8 22 L32 22 Q30 26 20 26 Q10 26 8 22Z" />
                <line x1="24" y1="10" x2="24" y2="2" stroke="white" strokeWidth="1.5" />
                <path d="M24 2 Q30 6 24 10" />
              </svg>
              <span className="text-white text-[8px] font-black tracking-widest leading-none mt-0.5">UAE VISA</span>
            </div>

            <div className="flex gap-2">
              <div className="w-16 h-16 rounded-full border border-yellow-400 bg-yellow-400/20 flex flex-col items-center justify-center text-[10px] font-bold text-center leading-tight shadow-sm">
                <span className="text-yellow-400">SSL</span>
                <span>CERTIFIED</span>
              </div>
              <div className="w-16 h-16 rounded-full border border-gray-300 bg-white/10 flex flex-col items-center justify-center text-[10px] font-bold text-center leading-tight shadow-sm">
                SECURE<br />PAYMENTS
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-normal tracking-wide mb-3 uppercase">About Us</h3>
            <p className="text-[15px] font-medium leading-relaxed mb-6">
              We are uae visa request facilitation service with vast experience and technical know-how, that helps worldwide travellers process for dubai visa online.
            </p>
            <Link href="#" className="inline-block bg-gradient-to-b from-gray-50 to-gray-200 text-gray-800 font-bold text-sm px-6 py-2.5 rounded shadow-sm border border-gray-300 hover:opacity-90 tracking-wide">
              MORE INFO
            </Link>
          </div>

          <div>
            <h3 className="text-xl font-normal mb-3">Certificates</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              <div className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold bg-white/10">IATA</div>
              <div className="w-14 h-14 rounded-full border-2 border-white flex flex-col items-center justify-center text-[9px] font-bold bg-white/10 leading-tight"><span>ISO</span><span>9001</span></div>
              <div className="w-14 h-14 rounded-full border-2 border-white flex flex-col items-center justify-center text-[9px] font-bold bg-white/10 leading-tight"><span>ISO</span><span>27001</span></div>
              <div className="w-14 h-14 rounded-full border-2 border-white flex flex-col items-center justify-center text-[10px] font-bold bg-white/10 leading-tight"><span>PCI</span><span>DSS</span></div>
            </div>
            <div className="inline-flex items-center gap-2 bg-white text-gray-800 px-3 py-1.5 rounded text-[11px] font-bold border border-gray-200 uppercase">
              <span className="text-green-600 bg-green-100 rounded px-1.5 py-0.5">🔒</span> Godaddy Verified & Secured
            </div>
          </div>

        </div>

        {/* Right Column */}
        <div className="w-full lg:w-[60%] lg:pl-10">
          <h3 className="text-2xl font-normal tracking-wide mb-6 uppercase">Important Links</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0">
            {/* Col 1 */}
            <div>
              {linksCol1.map((link, idx) => (
                <div key={idx} className="border-b border-white/20">
                  <Link href={link.href} className="block py-2 text-[15px] font-medium hover:underline flex items-center gap-3">
                    <div className="w-[5px] h-[5px] bg-white rounded-sm"></div>
                    {link.label}
                  </Link>
                </div>
              ))}
            </div>
            {/* Col 2 */}
            <div>
              {linksCol2.map((link, idx) => (
                <div key={idx} className="border-b border-white/20">
                  <Link href={link.href} className="block py-2 text-[15px] font-medium hover:underline flex items-center gap-3">
                    <div className="w-[5px] h-[5px] bg-white rounded-sm"></div>
                    {link.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-6">

        <div className="flex items-center gap-4">
          <span className="text-[15px] font-medium">Payment Method</span>
          <div className="flex items-center gap-1.5">
            <div className="px-2 py-1 bg-white text-blue-800 font-black text-xs italic rounded-sm shadow-sm">VISA</div>
            <div className="px-2 py-1 bg-white text-red-600 font-black text-xs italic rounded-sm shadow-sm">MasterCard</div>
            <div className="px-2 py-1 bg-white text-orange-500 font-black text-[10px] rounded-sm shadow-sm">DISCOVER</div>
            <div className="px-2 py-1 bg-blue-700 text-white border border-white font-black text-[9px] uppercase leading-tight rounded-sm shadow-sm">AMEX</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[15px] font-medium text-white/80">GCC Countries Served:</span>
          <div className="flex gap-3 text-2xl">
            <span title="United Arab Emirates" className="hover:scale-115 transition-transform cursor-default">🇦🇪</span>
            <span title="Saudi Arabia" className="hover:scale-115 transition-transform cursor-default">🇸🇦</span>
            <span title="Oman" className="hover:scale-115 transition-transform cursor-default">🇴🇲</span>
            <span title="Qatar" className="hover:scale-115 transition-transform cursor-default">🇶🇦</span>
            <span title="Kuwait" className="hover:scale-115 transition-transform cursor-default">🇰🇼</span>
            <span title="Bahrain" className="hover:scale-115 transition-transform cursor-default">🇧🇭</span>
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors shadow-lg border border-gray-800 ml-4"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
