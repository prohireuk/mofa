import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ApplyForm from "@/components/ApplyForm";

interface PageProps {
  searchParams: Promise<{ nationality?: string; visaType?: string }>;
}

export default async function ApplyPage({ searchParams }: PageProps) {
  const p = await searchParams;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow py-16 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-black text-center mb-2" style={{ color: "#1c2237" }}>
            🇦🇪 Dubai Visa Application Form
          </h1>
          <p className="text-center text-sm font-medium text-gray-500 mb-10">
            Complete the form below. Make sure all details exactly match your passport documents.
          </p>

          <ApplyForm
            initialNationality={p.nationality ?? ""}
            initialVisaType={p.visaType ?? "TOURIST_30_SINGLE"}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
