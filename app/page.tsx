import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EligibilityChecker from "@/components/EligibilityChecker";
import FaqAccordion from "@/components/FaqAccordion";
import VisaTabs from "@/components/VisaTabs";
import { VISA_TYPES } from "@/lib/visa";
import { CheckCircle } from "lucide-react";
import Image from "next/image";

// ---------- Data ----------
const HOW_TO_STEPS = [
  { num: "01", label: "Apply Dubai\nVisa Online" },
  { num: "02", label: "Pay visa\nfees online" },
  { num: "03", label: "Visa is sent\nfor processing" },
  { num: "04", label: "Print visa\n& fly to UAE" },
];

const WHY_US = [
  "More than 5 million visas issued and counting",
  "Quick processing & turnaround time",
  "Apply visa online from the comfort of your home",
  "Easy Dubai online visa application form",
  "Application handling by trained specialists",
  "Entire website secured & protected with Industry-Leading 256-bit SSL",
  "Convenient Payment Options - Credit and Debit Cards accepted",
  "Notification via email on each and every stage of processing",
  "24×7 chat support from experts",
];

const REVIEWS = [
  { name: "A. Kumar", date: "November 26, 2024", text: "Had a great experience applying for a UAE visa! The process was smooth, and I received my visa on time. Highly recommend for quick and hassle-free service.", stars: 5 },
  { name: "S. Al-Farsi", date: "November 26, 2024", text: "Applying for a UAE visa through Insta UAE Visa was super easy. The application form was straightforward, and I received my visa quickly. Highly recommended!", stars: 5 },
  { name: "J. Okafor", date: "August 07, 2024", text: "Great experience with the UAE transit visa. The process was quick, and my visa arrived well before my trip.", stars: 5 },
  { name: "M. Patel", date: "October 08, 2024", text: "Made the entire 60 Days Dubai Visa application so easy. Fast approval and no issues at all!", stars: 5 },
  { name: "T. Gomes", date: "September 12, 2024", text: "The UAE visa application form was simple and easy to fill out. Got my visa approved quickly. Great service!", stars: 5 },
  { name: "R. Mensah", date: "August 05, 2022", text: "Fast, efficient and friendly staff. I will recommend you to friends and make use of the service in future.", stars: 5 },
];

const NOTES = [
  "Visa fees must be paid online after submitting your application.",
  "Visa fees are non-refundable.",
  "Processing Time is approximately 24 to 72 working hours.",
  "Entry into Dubai is subject to immigration approval.",
  "All visas are valid for 60 days from the date of issue & the stay validity depends on the visa type you select.",
  "All Dubai Tourist Visa can be extended for 30 Days by paying the additional fees.",
];

const COUNTRIES_GRID = [
  "Afghanistan", "Albania", "Algeria", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahamas", "Bangladesh", "Belarus", "Belgium", "Brazil", "Brunei", "Bulgaria", "Cambodia", "Canada",
  "Chile", "China", "Colombia", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Egypt",
  "Estonia", "Ethiopia", "Fiji", "Finland", "France", "Germany", "Ghana", "Greece", "Hungary", "Iceland",
  "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan",
  "Kazakhstan", "Kenya", "Latvia", "Lebanon", "Libya", "Lithuania", "Malaysia", "Mexico", "Morocco",
  "Myanmar", "Nepal", "Netherlands", "New Zealand", "Nigeria", "Norway", "Pakistan", "Peru", "Philippines",
  "Poland", "Portugal", "Romania", "Russia", "Saudi Arabia", "Senegal", "Singapore", "South Africa",
  "South Korea", "Spain", "Sri Lanka", "Sudan", "Sweden", "Switzerland", "Syria", "Tanzania", "Thailand",
  "Turkey", "Uganda", "Ukraine", "United Kingdom (UK)", "United States of America (USA)", "Uruguay",
  "Uzbekistan", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe",
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="relative w-full flex flex-col justify-center min-h-[500px] lg:min-h-[75vh]"
        style={{
          backgroundImage: "url('/dubai-hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
        }}
      >
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 lg:px-8 py-12 md:py-16 flex flex-col md:flex-row items-center gap-6 lg:gap-10">
          {/* Left dark panel */}
          <div className="w-full md:w-1/2 lg:w-[55%] p-8 md:p-10 lg:p-14 rounded-xl shadow-2xl" style={{ background: "rgba(0,0,0,0.85)" }}>
            <h1 className="text-white text-2xl md:text-3xl font-normal tracking-wide mb-6">
              APPLY VISA NOW
            </h1>
            <EligibilityChecker />
          </div>
          {/* Right light panel */}
          <div className="w-full md:w-1/2 lg:w-[45%] p-8 md:p-10 lg:p-14 rounded-xl shadow-2xl" style={{ background: "rgba(255,240,240,0.92)" }}>
            <h2 className="text-xl md:text-2xl font-light uppercase leading-tight mb-4" style={{ color: "#8c0000" }}>
              GET <span className="font-bold" style={{ color: "#bf0000" }}>DUBAI VISA</span> EASIER &amp; FASTER
            </h2>
            <p className="text-gray-800 text-sm leading-relaxed mb-4">
              Our company traces its origins back to 2001 when we opened our first travel agency in Dubai.
              Over the past successful years in the travel industry we have gained expertise and specialized
              in Dubai Visa processing. With over 50 million Visa to Dubai already issued, you can trust us
              to deliver YOUR visa in time… always!
            </p>
          </div>
        </div>
      </section>

      {/* ── HOW TO APPLY ─────────────────────────────────── */}
      <section className="bg-white py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="section-heading mb-2">How to Apply</h2>
          <p className="text-gray-500 text-sm md:text-base mb-10 md:mb-14">Simple 4-step process to get your UAE visa</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {HOW_TO_STEPS.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-4">
                <div
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-white font-black text-xl md:text-2xl"
                  style={{ background: "#bf0000" }}
                >
                  {s.num}
                </div>
                <p className="text-sm md:text-base font-bold text-center text-gray-800 leading-snug whitespace-pre-line">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BANNER ─────────────────────────────────── */}
      <section className="py-10 md:py-12 px-4 md:px-6" style={{ background: "var(--red-bg)" }}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm md:text-base font-semibold text-gray-800 leading-relaxed max-w-5xl mx-auto">
            We have become the world's largest supplier of online UAE visas, successfully processing
            more than <strong>1,00,000 Visas of UAE per month</strong>. Our rejection rate is less than{" "}
            <strong>0.02%</strong> — the absolute lowest in the industry. We offer a{" "}
            <strong>100% refund guarantee*</strong> in the slim case your visa application is not
            approved by UAE immigration.
          </p>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────── */}
      <section className="bg-white py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <h2 className="section-heading text-left" style={{ textAlign: "left" }}>
              Why UAEVisa?
            </h2>
            <div className="h-1 w-16 mt-3 mb-6 md:mb-8 rounded" style={{ background: "#bf0000" }} />
            <ul className="space-y-3 md:space-y-4">
              {WHY_US.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm md:text-base text-gray-700">
                  <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: "#bf0000" }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl overflow-hidden shadow-2xl h-full flex flex-col">
            <div className="relative w-full flex-1 min-h-[280px] md:min-h-[320px]">
              <Image
                src="/dubai-hero.jpg"
                alt="Dubai skyline"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
            <div className="p-4 md:p-6 bg-gray-50 border-t border-gray-200 flex items-center">
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                Dubai is the world's most loved playground among tourists. Apply your Dubai eVisa
                online today and explore all seven UAE Emirates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VISA TYPES (tabbed) ───────────────────────────── */}
      <section id="visa-types" className="py-12 md:py-20 px-4 md:px-6" style={{ background: "#f5f5f5" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading mb-6 md:mb-8">Types of UAE Visa</h2>
          <VisaTabs />
        </div>
      </section>

      {/* ── CUSTOMER REVIEWS ─────────────────────────────── */}
      <section id="reviews" className="bg-white py-12 md:py-20 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading mb-8 md:mb-12">Customer Reviews</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {REVIEWS.map((r, i) => (
              <div key={i} className="border border-gray-200 rounded-xl p-5 md:p-6 bg-white shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-3 md:mb-4">
                    {[...Array(r.stars)].map((_, s) => (
                      <span key={s} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 italic leading-relaxed mb-4 md:mb-6">"{r.text}"</p>
                </div>
                <div className="border-t border-gray-100 pt-3 md:pt-4 flex justify-between text-xs text-gray-400">
                  <strong className="text-gray-800 text-sm">{r.name}</strong>
                  <span>{r.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ELIGIBLE COUNTRIES ───────────────────────────── */}
      <section className="py-12 md:py-20 px-4 md:px-6" style={{ background: "#f5f5f5" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="section-heading mb-8 md:mb-10">Countries We Serve</h2>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-8 max-h-72 md:max-h-80 overflow-y-auto shadow-sm">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
              {COUNTRIES_GRID.map((c) => (
                <Link
                  key={c}
                  href={`/apply?nationality=${encodeURIComponent(c)}`}
                  className="text-xs md:text-sm text-gray-600 hover:text-red-700 hover:underline py-1 font-medium"
                >
                  {c}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NOTES / RULES ────────────────────────────────── */}
      <section className="bg-white py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="border border-yellow-300 bg-yellow-50 rounded-xl p-6 md:p-8 shadow-sm">
            <h3 className="font-black text-base md:text-lg text-yellow-900 mb-5 md:mb-6 uppercase tracking-wide">Important Notes</h3>
            <ol className="space-y-3 md:space-y-4">
              {NOTES.map((note, i) => (
                <li key={i} className="flex gap-3 md:gap-4 text-sm md:text-base text-gray-800 font-medium items-start">
                  <span
                    className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full text-white text-xs md:text-sm font-black flex items-center justify-center shadow-sm"
                    style={{ background: "#bf0000" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── FAQs ─────────────────────────────────────────── */}
      <section id="faq" className="py-12 md:py-20 px-4 md:px-6" style={{ background: "#f5f5f5" }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="section-heading mb-8 md:mb-12">Frequently Asked Questions</h2>
          <FaqAccordion />
        </div>
      </section>

      {/* ── PRE-REQUISITES ───────────────────────────────── */}
      <section className="bg-white py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div>
            <h2 className="text-lg md:text-xl font-black uppercase mb-1 pb-2 border-b-2 border-gray-200" style={{ color: "#bf0000" }}>
              Pre-Requisites for Applying for an Online Dubai Visa
            </h2>
            <div className="mt-4 text-sm text-gray-700 space-y-4 leading-relaxed">
              <p>Every traveller is required to obtain a permit before accessing the borders of a country. To visit The United Arab Emirates, one must carry a <strong>Dubai Tourist visa</strong>. While applying for a travel permit, one must possess the following requirements:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>A digital copy of the applicant&apos;s valid passport.</li>
                <li>A clear front-facing photograph.</li>
              </ul>
              <p>The above-cited prerequisites are enough to apply for an online travel permit to Dubai. Any visitor travelling on urgent grounds can source their permit through our Express Service. The entire process of online application can be completed in just a few minutes.</p>
              <p>Repeated applicants enjoy a seamless procedure as they only have to enter their passport number and we take it from there. Applicants enjoy 24×7 visa assistance available via chat, email and calls.</p>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <div className="relative w-full flex-1 min-h-[280px] md:min-h-[320px]">
              <Image
                src="/dubai-flag.jpg"
                alt="Dubai skyline"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
            <div className="bg-gray-50 p-4 text-center">
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">United Arab Emirates · Ministry of Interior</p>
              <p className="text-lg font-black mt-2" style={{ color: "#bf0000" }}>eVisa — إلكتروني تأشيرة</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── DUBAI FACTS AND FIGURES ──────────────────────── */}
      <section className="py-12 md:py-16 px-4 md:px-6" style={{ background: "var(--red-bg)" }}>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img src="/dubai-hero.jpg" alt="Dubai Skyline" className="w-full h-48 md:h-64 object-cover" style={{ filter: "saturate(0.7) hue-rotate(200deg)" }} />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-black uppercase mb-4 pb-2 border-b-2 border-gray-300" style={{ color: "#bf0000" }}>
              Dubai Facts and Figures
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm text-gray-700">
                <tbody className="divide-y divide-gray-200">
                  {[
                    ["Name", "United Arab Emirates", "Location", "Middle East"],
                    ["Time", "IST (-) 1½ hours", "Capital", "Abu Dhabi"],
                    ["Major cities", "Dubai, Abu Dhabi, Sharjah", "Language", "Arabic (official), English"],
                    ["Currency", "UAE Dirham (AED)", "Religion", "Islam (official)"],
                    ["Climate", "Arid desert; hot summers", "Electricity", "220–240 V, 50 Hz"],
                    ["Dialing code", "+971", "Internet TLD", ".ae"],
                  ].map(([k1, v1, k2, v2], i) => (
                    <tr key={i} className="even:bg-white">
                      <td className="py-2 pr-2 font-semibold text-gray-500 whitespace-nowrap">{k1}</td>
                      <td className="py-2 pr-4 font-medium">{v1}</td>
                      <td className="py-2 pr-2 font-semibold text-gray-500 whitespace-nowrap">{k2}</td>
                      <td className="py-2 font-medium">{v2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS OF E-VISA ───────────────────────────── */}
      <section className="bg-white py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div>
            <h2 className="text-lg md:text-xl font-black uppercase mb-1 pb-2 border-b-2 border-gray-200" style={{ color: "#bf0000" }}>
              Benefits of E-Visa Over Sticker Visa
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-700">
              {[
                "Easy online application form",
                "Apply from anywhere as per your wish",
                "Convenient and cheaper",
                "Less processing time (Maximum of 3 working days)",
                "Least documentation",
                "Various visas with different stay validity",
                "Approved e-visa is available in the pdf format",
                "The approved Dubai e-visa grants entry in all the emirates",
                "No need to submit the original documents or stand at the immigration counter",
                "Simple way to track the status of an application with a reference number",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-white text-[9px] font-black" style={{ background: "#bf0000" }}>✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <div className="relative w-full flex-1 min-h-[280px] md:min-h-[320px]">
              <Image
                src="/UAE DESIGN.jpg"
                alt="Dubai skyline"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── DUBAI TOURIST E-VISA ─────────────────────────── */}
      <section className="py-12 md:py-16 px-4 md:px-6" style={{ background: "var(--red-bg)" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-lg md:text-xl font-black uppercase mb-1 pb-2 border-b-2 border-red-300" style={{ color: "#bf0000" }}>
            Dubai Tourist E-Visa
          </h2>
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mt-4 mb-4">Get Dubai Visa easier &amp; faster</h3>
          <div className="text-sm text-gray-700 space-y-4 leading-relaxed max-w-4xl">
            <p>Visitors can apply for a travel permit for tourism purposes. As Dubai is a hot spot for leisure and entertainment, the country has lucrative and innovative procedures in place to facilitate an amazing travel experience.</p>
            <p>Any traveller planning to discover the attractions of Dubai can apply for a Dubai travel permit through our website from anywhere in the world. Simple steps, quick submission and safe payment options make Dubai travel extremely effortless.</p>
          </div>
        </div>
      </section>

      {/* ── DUBAI DELIGHTS ───────────────────────────────── */}
      <section className="bg-white py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-lg md:text-xl font-black uppercase mb-1 pb-2 border-b-2 border-gray-200" style={{ color: "#bf0000" }}>
            Dubai Delights — To Steer Your Next Vacation
          </h2>
          <div className="mt-4 text-sm text-gray-700 space-y-4 leading-relaxed">
            <ul className="list-disc pl-5 space-y-2">
              {[
                "Dubai Beaches never fails to impress you",
                "Malls like Ibn Battuta Mall, The Dubai Mall, The Emirates Mall and Dragon Mart are iconic places loved by visitors.",
                "Legoland is a kids' paradise.",
                "Hollywood Theme Park is an amazing hub for entertainment lovers.",
                "The brow-raising experience at Burj Khalifa will leave you enthralled.",
                "Burj Al-Arab — the iconic hotel is the first-ever structure standing on a human-made island.",
                "Global Village in Dubai is the perfect example of peace and brotherhood.",
                "Palm Jumeriah laps luxurious nests and shopping arcades.",
              ].map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <p>The above list is never-ending. The recent onset of the Museum of the Future has surpassed all expectations declaring Dubai a futuristic destination.</p>
            <p>The GCC countries in proximity are top tourist destinations in the world. The United Arab Emirates is a part of the Gulf Co-operation Council. Enjoying vacations in these countries is an add-on that Dubai offers.</p>
            <p>A 3-hour drive away is the sophisticated capital of the United Arab Emirates — Abu Dhabi. The Emirate is adorned with classy vibes and architecture that spells a cast on the visitor. Entertainment options like Ferrari World and Yas Water World have impressed people of all ages.</p>
          </div>
        </div>
      </section>

      {/* ── THINGS TO DO ON ARRIVAL ──────────────────────── */}
      <section className="py-12 md:py-16 px-4 md:px-6" style={{ background: "#f5f5f5" }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-lg md:text-xl font-black uppercase mb-1 pb-2 border-b-2 border-gray-300" style={{ color: "#bf0000" }}>
            Things to Be Done on Arrival in Dubai
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-gray-700">
            {[
              "Get ready with all the travel documents and produce them at the Immigration Desk for verification.",
              "Be sure you are not carrying any item that is not allowed to pass through customs including books, videotapes, etc.",
              "Keep a copy of your passport or the original one with you while roaming in Dubai.",
              "Ensure to remember & note all the emergency numbers.",
              "Keep in mind all the rules and regulations laid down by the government.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full text-white text-[10px] font-black flex items-center justify-center mt-0.5" style={{ background: "#bf0000" }}>
                  {i + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── DUBAI – THE LOVECHILD ────────────────────────── */}
      <section className="bg-white py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div>
            <h2 className="text-lg md:text-xl font-black uppercase mb-1 pb-2 border-b-2 border-gray-200" style={{ color: "#bf0000" }}>
              Dubai — The Lovechild of the United Arab Emirates
            </h2>
            <div className="mt-4 text-sm text-gray-700 space-y-4 leading-relaxed">
              <p>The Emirate of Dubai is the world's most loved playground among tourists. A staggering 7.1 million tourists stepped into Dubai in Q1 of 2022. The stay occupancy in Dubai peaked at 74%, one of the highest in the world.</p>
              <p>A huge influx of applicants applying for online Dubai visa was witnessed by various visa service providers. The UAE Government is leaving no stone unturned to make Dubai a world-class tourist destination.</p>
              <p>Another major criterion that has fuelled the tourism sector of Dubai is the ease of Dubai visa procedures. With online visa application forms and online submission of pre-requisites, journeys and attending events have become more accessible.</p>
              <p>The nearby happenings of the Emirate of Dubai have enabled travellers to visit other destinations while on a vacation to Dubai. Other emirates like Sharjah and Abu Dhabi are just a drive away.</p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <div className="relative w-full flex-1 min-h-[280px] md:min-h-[320px]">
              <Image
                src="/plane.jpg"
                alt="Dubai skyline"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
            <div className="bg-gray-50 p-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 text-center font-semibold">Burj Khalifa · Downtown Dubai, UAE</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
