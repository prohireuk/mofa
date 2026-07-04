import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface RouteParams {
  params: Promise<{
    ref: string;
  }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { ref } = await params;

    const application = await prisma.visaApplication.findUnique({
      where: { referenceCode: ref },
      include: {
        applicants: true,
      },
    });

    if (!application) {
      return NextResponse.json(
        { error: "Application not found" },
        { status: 404 }
      )
    }

    return NextResponse.json(application);
  } catch (error) {
    console.error("Fetch application error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
