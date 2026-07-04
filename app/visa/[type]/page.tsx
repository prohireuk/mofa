"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState, use } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const visaDataMap: Record<string, { duration: string, title: string, entry: string, validity: string, processing: string, value: string, titleCaps: string }> = {
  "tourist-14-single": { duration: "14 days", title: "14 Days Dubai Visa", entry: "Single Entry", validity: "60 days", processing: "48 - 72 Working Hours", value: "TOURIST_14_SINGLE", titleCaps: "14 DAYS" },
  "tourist-30-single": { duration: "30 days", title: "30 Days Dubai Visa", entry: "Single Entry", validity: "60 days", processing: "48 - 72 Working Hours", value: "TOURIST_30_SINGLE", titleCaps: "30 DAYS" },
  "tourist-30-multi": { duration: "30 days", title: "30 Days Dubai Visa", entry: "Multiple Entry", validity: "60 days", processing: "48 - 72 Working Hours", value: "TOURIST_30_MULTI", titleCaps: "30 DAYS MULTIPLE ENTRY" },
  "tourist-60-single": { duration: "60 days", title: "60 Days Dubai Visa", entry: "Single Entry", validity: "60 days", processing: "48 - 72 Working Hours", value: "TOURIST_60_SINGLE", titleCaps: "60 DAYS" },
  "transit-96-single": { duration: "96 hours", title: "96 Hours Transit Visa", entry: "Single Entry", validity: "60 days", processing: "48 - 72 Working Hours", value: "TRANSIT_96_SINGLE", titleCaps: "96 HOURS" }
};

export default function VisaTypePage({ params }: { params: Promise<{ type: string }> }) {
  const unwrappedParams = use(params);
  const data = visaDataMap[unwrappedParams.type];
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!data) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Visa type not found</h1>
        <Link href="/" className="text-green-700 hover:underline">Return to Home</Link>
      </div>
    </div>
  );

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    { q: `What is the validity period of a ${data.duration} ${data.entry} Visa?`, a: `The permit's validity remains authentic for ${data.validity} from the issue date.` },
    { q: `Is extension allowed over a ${data.duration} ${data.entry} Visa?`, a: `No, you cannot extend this visa, so make sure you plan your trip accordingly.` },
    { q: `Can I go to Sharjah on this visa?`, a: `Yes, Dubai Visa is recognised across all the constituents of UAE. You can travel to Sharjah and other neighbouring emirates.` },
    { q: `Can I avail a visa at the earliest?`, a: `Yes, Express Service is available if an early visa is desired.` },
    { q: `How can I check the status of my visa application?`, a: `You can track your application directly on our website using your reference number on the Track Application page.` }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      {/* Header Banner */}
      <div className="relative w-full h-[250px] md:h-[350px] flex items-center justify-center bg-gray-900 overflow-hidden">
        {/* Fallback pattern since we don't have an airplane image */}
        <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-[#1c2237]/80"></div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 h-full flex flex-col justify-between py-6">
          <div className="flex justify-between items-start text-white text-sm md:text-base font-bold tracking-widest uppercase">
            <span>VISA</span>
            <span>Visa Requirement</span>
          </div>
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
              {data.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-white text-sm font-bold">
              <span>Express service also available</span>
              <span className="opacity-50">|</span>
              <Link href={`/apply?visaType=${data.value}`} className="bg-[#2e7d32] hover:bg-green-600 px-6 py-2.5 rounded shadow-lg transition-colors">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-grow w-full max-w-5xl mx-auto px-6 py-20 space-y-20">
        
        {/* Introduction */}
        <section className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-4" style={{ color: "#2e7d32" }}>Introduction</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed font-medium">
            <p>
              A {data.duration} Dubai visa is a great way to explore the city for first-time visitors. This visa lets you stay in Dubai for up to {data.duration} consecutive days and is valid for a {data.entry.toLowerCase()}. It's important to note that you cannot extend this visa, so make sure you plan your trip accordingly. Out here you everything you need to know about the {data.duration} Dubai visa.
            </p>
            <p>
              The requirements for the {data.duration} Dubai visa are relatively simple. This entire process can be completed online in minutes, and you will receive your {data.duration} dubai evisa via email after approval.
            </p>
          </div>
        </section>

        {/* Detailed Q&A inline */}
        <section className="space-y-12">
          <div>
            <h3 className="text-lg font-bold mb-2 text-gray-900">What is meant by a {data.duration} {data.entry} Dubai Visa?</h3>
            <p className="text-gray-700 leading-relaxed">
              A {data.duration} {data.entry} Dubai Visa implies that a person can stay for {data.duration} in Dubai or neighbouring emirates. With this visa, visitors can attend business meetings, attend functions, meet relatives and friends and go sightseeing. The permit's validity remains authentic for {data.validity} from the issue date.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2 text-gray-900">What type of entry is possible over a {data.duration} {data.entry} Dubai Visa?</h3>
            <p className="text-gray-700 leading-relaxed">
              The visa grants a {data.entry.toLowerCase()} in Dubai or other emirates. If travellers wish to have another visit, they will have to apply again. A {data.duration} stay is permissible on this visa.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2 text-gray-900">What are the pre-requisites for a {data.duration} {data.entry} Dubai Visa?</h3>
            <p className="text-gray-700 leading-relaxed">
              Only two pre-requisites can do the needful, i.e. a passport that holds validity for 60 days before the journey begins and a passport-sized photo of a visa seeker.<br /><br />
              Regarding children (0 to 13 years), a birth certificate is also required along with the above-cited documents.
            </p>
          </div>
        </section>

        {/* Step-by-Step */}
        <section className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold mb-6" style={{ color: "#2e7d32" }}>
            How do I apply for a {data.duration} {data.entry} Dubai Visa?
          </h2>
          <p className="text-gray-700 mb-8 font-medium">An applicant has to take up the following steps:</p>
          
          <div className="space-y-10">
            <div>
              <h3 className="font-bold text-lg mb-1" style={{ color: "#2e7d32" }}>Step - 1</h3>
              <p className="text-gray-700">Click on the Dubai Visa Application Form tab in the menu or the "Apply Now" button.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1" style={{ color: "#2e7d32" }}>Step - 2</h3>
              <p className="text-gray-700">Fill in the information with authentic information. Upload documents as passport copy and colour photograph. Press the Add More Applicant button to add more members to the application. Then, click on the Submit Application tab.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1" style={{ color: "#2e7d32" }}>Step - 3</h3>
              <p className="text-gray-700">Make payments via visa card, debit card, or credit card and receive a confirmation of submission of the application on the registered email id.</p>
            </div>
          </div>
        </section>

        {/* Processing & Why Us */}
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">How much time will it take to process a {data.duration} {data.entry} Dubai Visa?</h3>
            <p className="text-gray-700 leading-relaxed">
              Normal Service takes 2 to 3 working days, while Express Service is also available if an early visa is desired.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-gray-900">Why should I not miss Insta Dubai Visa?</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-2 leading-relaxed">
              <li>Guaranteed secrecy of the documents with 256-SSL Encryption</li>
              <li>Easy and quick processing</li>
              <li>24x7 Helpline Desk - Chat Support/WhatsApp/Phone/email/Skype</li>
              <li>Track application with reference number</li>
              <li>Hassle-free services by experts</li>
              <li>Least possible documentation</li>
              <li>Assured information on registered email id</li>
              <li>Inclusive of all charges</li>
            </ul>
          </div>
        </div>

        {/* Notable Points */}
        <section>
          <h3 className="text-xl font-bold mb-4 text-gray-900">What are the notable points?</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-2 leading-relaxed">
            <li>Insta Dubai Visa does not offer any work/job/employment opportunity in Dubai.</li>
            <li>You can enjoy a free and easy process by providing precise information.</li>
            <li>Possessing a printout of a visa is a must.</li>
            <li>Nationals of GCC countries only have to present their passport at the immigration counter to travel throughout the UAE.</li>
            <li>Dubai Visa is recognised across all the constituents of UAE.</li>
          </ul>
        </section>

        {/* Conclusion */}
        <section className="bg-gray-100 p-8 rounded-xl border border-gray-200">
          <h2 className="text-xl font-bold mb-3" style={{ color: "#2e7d32" }}>Conclusion</h2>
          <p className="text-gray-700 leading-relaxed font-medium">
            The {data.duration} Dubai visa is a great way to explore everything the city offers. With this visa, you'll have plenty of time to visit top attractions like the Burj Khalifa, take a shopping spree on The Dubai Mall, and explore the city's vibrant nightlife. Make sure to apply for your visa online and comply with all the requirements so you can enjoy your time in Dubai without any hassle.
          </p>
        </section>

        {/* Data Table */}
        <section className="mb-12">
          <div className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
            <table className="w-full text-left bg-white">
              <thead>
                <tr style={{ background: "#2e7d32" }}>
                  <th className="px-6 py-4 text-white font-bold uppercase text-sm tracking-wide">SERVICE TYPE</th>
                  <th className="px-6 py-4 text-white font-bold uppercase text-sm tracking-wide">REGULAR VISA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-800 bg-gray-50">Type of Visa</td>
                  <td className="px-6 py-4 text-gray-600">{data.title} {data.entry}</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-800 bg-gray-50">Visa Validity</td>
                  <td className="px-6 py-4 text-gray-600">{data.validity} from the date of issue</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-800 bg-gray-50">Stay Validity</td>
                  <td className="px-6 py-4 text-gray-600">{data.duration} from the date of entry</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold text-gray-800 bg-gray-50">Processing Time</td>
                  <td className="px-6 py-4 text-gray-600">{data.processing}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 text-center">
            <Link
              href={`/apply?visaType=${data.value}`}
              className="inline-block px-12 py-4 rounded text-white font-bold text-lg shadow-md hover:shadow-xl transition-all"
              style={{ background: "#2e7d32" }}
            >
              Apply Now
            </Link>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="border-t border-gray-200 pt-12">
          <h2 className="text-2xl font-bold mb-8 uppercase tracking-wide text-center" style={{ color: "#2e7d32" }}>
            {data.titleCaps} ONLINE DUBAI VISA - FREQUENTLY ASKED QUESTIONS
          </h2>
          <div className="space-y-3 max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm">
                <button
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors focus:outline-none"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="font-bold text-gray-800">{faq.q}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 text-gray-600 border-t border-gray-100 pt-4 leading-relaxed bg-gray-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
