import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const { referenceCode } = await request.json();

    if (!referenceCode) {
      return NextResponse.json({ error: "referenceCode is required" }, { status: 400 });
    }

    // Fetch the application with its applicants
    const application = await prisma.visaApplication.findUnique({
      where: { referenceCode },
      include: { applicants: true },
    });

    if (!application) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 });
    }

    const flutterwaveSecretKey = process.env.FLUTTERWAVE_SECRET_KEY;
    if (!flutterwaveSecretKey) {
      return NextResponse.json({ error: "Payment gateway not configured" }, { status: 500 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    // Build the Flutterwave Standard payment link
    const payload = {
      tx_ref: `${referenceCode}-${Date.now()}`,
      amount: application.totalFee,
      currency: "USD",
      redirect_url: `${baseUrl}/checkout/success?ref=${referenceCode}`,
      customer: {
        email: application.email,
        phonenumber: application.phone,
        name: application.applicants[0]?.fullName ?? "Applicant",
      },
      customizations: {
        title: "UAE Visa Payment",
        description: `Dubai Visa — ${referenceCode}`,
        logo: `${baseUrl}/favicon.ico`,
      },
      meta: {
        referenceCode,
        visaType: application.visaType,
      },
    };

    const fwRes = await fetch("https://api.flutterwave.com/v3/payments", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${flutterwaveSecretKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const fwData = await fwRes.json();

    if (fwData.status !== "success") {
      console.error("Flutterwave error:", fwData);
      return NextResponse.json({ error: fwData.message ?? "Payment initiation failed" }, { status: 500 });
    }

    return NextResponse.json({ paymentUrl: fwData.data.link });
  } catch (error) {
    console.error("Flutterwave initiate error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
