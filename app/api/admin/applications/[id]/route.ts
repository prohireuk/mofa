import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { supabaseAdmin } from "@/lib/supabase";
import { ApplicationStatus } from "@/app/generated/prisma/client";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    // Authenticate
    const cookieStore = await cookies();
    const session = cookieStore.get("admin_session");
    if (session?.value !== "authenticated") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const contentType = request.headers.get("content-type") || "";
    let status: ApplicationStatus | undefined;
    let statusNote: string | null | undefined;
    let visaPdfUrl: string | undefined;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      status = formData.get("status") as ApplicationStatus;
      statusNote = formData.get("statusNote") as string | null;
      
      const visaPdfFile = formData.get("visaPdf") as File | null;

      // Handle PDF upload if provided
      if (visaPdfFile && visaPdfFile.size > 0) {
        const isSupabaseConfigured =
          process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY;

        if (isSupabaseConfigured) {
          try {
            const fileBuffer = Buffer.from(await visaPdfFile.arrayBuffer());
            const path = `approved_visas/${id}_evisa_${Date.now()}_${visaPdfFile.name}`;
            const { error: uploadError } = await supabaseAdmin.storage
              .from("visa-documents")
              .upload(path, fileBuffer, {
                contentType: "application/pdf",
                upsert: true,
              });

            if (!uploadError) {
              const { data } = supabaseAdmin.storage
                .from("visa-documents")
                .getPublicUrl(path);
              visaPdfUrl = data.publicUrl;
            } else {
              console.error("Supabase PDF upload error:", uploadError);
            }
          } catch (err) {
            console.error("PDF upload failed:", err);
          }
        } else {
          // If Supabase is not configured, simulate a URL
          visaPdfUrl = `/uploads/mock-approved-${id}.pdf`;
        }
      }
    } else {
      const body = await request.json();
      status = body.status;
      statusNote = body.statusNote;
      visaPdfUrl = body.visaPdfUrl;
    }

    if (!status) {
      return NextResponse.json({ error: "Missing status field" }, { status: 400 });
    }

    // Update the database record
    const updatedApplication = await prisma.visaApplication.update({
      where: { id },
      data: {
        status,
        statusNote,
        ...(visaPdfUrl !== undefined && { visaPdfUrl }),
      },
    });

    return NextResponse.json(updatedApplication);
  } catch (error) {
    console.error("Update application error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
