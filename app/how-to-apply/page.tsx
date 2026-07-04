import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Apply - UAEVisa",
  description: "Simple 4-step process to apply for your Dubai Visa online.",
};

const STEPS = [
  {
    num: 1,
    title: "Choose your nationality & the country you are living in.",
    desc: `"We have included an exhaustive list of countries which is more than any other service provider. This ensures no matter which country you belong to, your dubai visa application is processed without any hassle."`,
    img: "/step-1-placeholder.png"
  },
  {
    num: 2,
    title: `Choose your preferred DUBAI Visa type & click on "Apply Now"`,
    desc: `"We believe in complete transparency, and that's why we show you a list of all the required documents and the total cost of the application at this stage, so you don't have any nasty surprises once you complete dubai visa application form."`,
    img: "/step-2-placeholder.png"
  },
  {
    num: 3,
    title: "Complete your DUBAI Visa application form",
    desc: `"We have simplified the application form so that even a first time applicant can fill this form in less than 2 minutes. You can add as many applicants (travelling in a single group) as you want from this single form. And yes, we are a stickler for privacy rights, that's why all your personal information entered are SSL Encrypted."`,
    img: "/step-3-placeholder.png"
  },
  {
    num: 4,
    title: "Pay your DUBAI Visa application fees online through our secured payment gateway",
    desc: `"Pay your application fee securely and with complete peace of mind through our trusted payment gateway which uses an industry-leading 256-bit SSL for added security. We know you want choices, that's why we have included the option of payment both using your credit card or your debit card."`,
    img: "/step-4-placeholder.png"
  }
];

export default function HowToApplyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-grow py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold" style={{ color: "#2e7d32" }}>
              How to Apply <span className="text-green-800">Dubai Visa</span>
            </h1>
            <div className="h-1 w-24 mx-auto mt-4 rounded" style={{ background: "#2e7d32" }}></div>
          </div>

          {/* Steps */}
          <div className="space-y-10 w-full">
            {STEPS.map((step) => (
              <div key={step.num} className="bg-white border border-gray-200 rounded-lg flex flex-col md:flex-row shadow-sm overflow-hidden min-h-[160px]">
                
                {/* Desktop Tab Column */}
                <div className="hidden md:flex flex-shrink-0 w-48 items-start pt-8 border-r border-gray-100 bg-gray-50/50">
                  <div className="w-full py-4 text-white font-black text-2xl flex items-center justify-center shadow-sm rounded-r-full mr-4" style={{ background: "#2e7d32" }}>
                    Step {step.num}
                  </div>
                </div>

                {/* Mobile Tab */}
                <div className="md:hidden text-white font-black text-xl px-6 py-4" style={{ background: "#2e7d32" }}>
                  Step {step.num}
                </div>

                {/* Content Area */}
                <div className="flex-1 p-6 md:p-10 flex flex-col justify-center">
                  <h2 className="text-2xl font-normal mb-4" style={{ color: "#2e7d32" }}>
                    {step.title}
                  </h2>
                  <p className="text-gray-700 text-[15px] font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Apply Now Button */}
          <div className="text-center mt-16 mb-8">
            <Link
              href="/apply"
              className="inline-block px-12 py-4 rounded text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
              style={{ background: "#2e7d32" }}
            >
              Apply Now
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
