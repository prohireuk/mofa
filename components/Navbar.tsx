"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

const VISA_LINKS = [
  { label: "14 Days Dubai Visa", href: "/visa/tourist-14-single" },
  { label: "30 Days Dubai Visa", href: "/visa/tourist-30-single" },
  { label: "30 Days Dubai Visa Multiple Entry", href: "/visa/tourist-30-multi" },
  { label: "60 Days Dubai Visa", href: "/visa/tourist-60-single" },
  { label: "96 Hours Transit Visa", href: "/visa/transit-96-single" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Track Application", href: "/track" },
  { label: "How to Apply", href: "/how-to-apply" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visaOpen, setVisaOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full sticky top-0 z-50 shadow-md">
      <nav className="bg-white border-b border-gray-200 py-3">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between gap-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            {/* Circular badge logo */}
            <div
              className="w-14 h-14 rounded-full flex flex-col items-center justify-center border-4 shadow-md flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#1b5e20,#2e7d32)", borderColor: "#1b5e20" }}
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
            <div className="leading-none hidden sm:block">
              <span className="block text-[15px] font-black" style={{ color: "#2e7d32" }}>UAEVisa</span>
              <span className="block text-[11px] font-semibold text-gray-400 tracking-wide">UAE VISA SPECIALISTS</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-gray-800">
            {NAV_LINKS.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-6 py-2.5 rounded-full transition-colors whitespace-nowrap ${
                    active
                      ? "text-white shadow-md"
                      : "hover:text-green-700"
                  }`}
                  style={active ? { background: "#2e7d32" } : undefined}
                >
                  {l.label}
                </Link>
              );
            })}

            {/* Visa Types Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setVisaOpen(true)}
              onMouseLeave={() => setVisaOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 hover:text-green-700 transition-colors cursor-pointer whitespace-nowrap">
                Visa Types <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {visaOpen && (
                <div className="absolute top-full left-0 w-64 bg-white border border-gray-200 shadow-xl rounded-b z-50">
                  {VISA_LINKS.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="block px-4 py-3 text-xs text-gray-600 hover:bg-green-50 hover:text-green-800 border-b border-gray-100 transition-colors"
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/apply" className="px-4 py-2 hover:text-green-700 transition-colors whitespace-nowrap">
              Visa Application Form
            </Link>

            <Link href="/#faq" className="px-4 py-2 hover:text-green-700 transition-colors whitespace-nowrap">
              Contact Us
            </Link>
          </div>

          {/* WhatsApp CTA + hamburger */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href="https://api.whatsapp.com/send?phone=254794637982"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 text-white text-[13px] font-medium px-5 py-2.5 rounded-full shadow-md transition-transform hover:scale-105"
              style={{ background: "#25a244" }}
            >
              {/* WhatsApp SVG icon */}
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              <div>
                <div className="text-[10px] font-semibold opacity-90">Chat with us on</div>
                <div className="text-[13px] font-black">+254794637982</div>
              </div>
            </a>
            <button className="lg:hidden text-gray-700 p-1" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white pb-4">
            {[...NAV_LINKS, { label: "Visa Application Form", href: "/apply" }, { label: "Contact Us", href: "/#faq" }].map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 border-b border-gray-100"
              >
                {l.label}
              </Link>
            ))}
            <div className="px-4 pt-3">
              <p className="text-[10px] text-gray-400 uppercase font-bold mb-2">Visa Types</p>
              {VISA_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-xs text-gray-500 hover:text-green-700"
                >
                  • {l.label}
                </Link>
              ))}
            </div>
            <a
              href="https://api.whatsapp.com/send?phone=254794637982"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-4 mt-3 flex items-center gap-2 justify-center text-white text-sm font-bold py-2.5 rounded"
              style={{ background: "#25a244" }}
            >
              💬 WhatsApp: +254794637982
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}