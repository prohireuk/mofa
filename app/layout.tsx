import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dubai Visa Online - Get Approved in 24 Hours | UAEVisa Portal",
  description:
    "Apply Dubai Visa online. Submit your UAE eVisa application from any country and get your Dubai tourist or transit visa in 24-72 hours. 99.8% approval rate.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
