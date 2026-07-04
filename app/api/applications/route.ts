import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { supabaseAdmin } from "@/lib/supabase";
import { generateReferenceCode, VisaTypeValue } from "@/lib/visa";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    // Extact core fields
    const visaType = formData.get("visaType") as VisaTypeValue;
    const nationality = formData.get("nationality") as string;
    const travelingFrom = (formData.get("travelingFrom") as string) || null;
    const intendedEntryStr = formData.get("intendedEntry") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const totalFeeStr = formData.get("totalFee") as string;
    const applicantsCountStr = formData.get("applicantsCount") as string;

    if (!visaType || !nationality || !intendedEntryStr || !email || !phone) {
      return NextResponse.json({ error: "Missing required trip fields" }, { status: 400 });
    }

    const intendedEntry = new Date(intendedEntryStr);
    const totalFee = parseFloat(totalFeeStr) || 0;
    const applicantsCount = parseInt(applicantsCountStr) || 1;

    // Generate unique reference
    const referenceCode = generateReferenceCode();

    // Create the Visa Application
    const application = await prisma.visaApplication.create({
      data: {
        referenceCode,
        visaType,
        intendedEntry,
        travelingFrom,
        email,
        phone,
        totalFee,
      },
    });

    const isSupabaseConfigured =
      process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY;

    // Process each applicant
    for (let idx = 0; idx < applicantsCount; idx++) {
      const fullName = formData.get(`applicants[${idx}][fullName]`) as string;
      const passportNumber = formData.get(`applicants[${idx}][passportNumber]`) as string;
      const dateOfBirthStr = formData.get(`applicants[${idx}][dateOfBirth]`) as string;
      const gender = formData.get(`applicants[${idx}][gender]`) as string;

      const passportScanFile = formData.get(`passportScan_${idx}`) as File | null;
      const photoFile = formData.get(`photo_${idx}`) as File | null;

      let passportScanUrl = "/uploads/mock-passport.jpg";
      let photoUrl = "/uploads/mock-photo.jpg";

      // Upload passport scan to Supabase if configured, else use mock URL
      if (isSupabaseConfigured && passportScanFile) {
        try {
          const fileBuffer = Buffer.from(await passportScanFile.arrayBuffer());
          const path = `${referenceCode}/${idx}_passport_${Date.now()}_${passportScanFile.name}`;
          const { error: uploadError } = await supabaseAdmin.storage
            .from("visa-documents")
            .upload(path, fileBuffer, {
              contentType: passportScanFile.type,
              upsert: true,
            });

          if (!uploadError) {
            const { data } = supabaseAdmin.storage
              .from("visa-documents")
              .getPublicUrl(path);
            passportScanUrl = data.publicUrl;
          }
        } catch (err) {
          console.error("Passport scan upload failed:", err);
        }
      }

      // Upload portrait photo to Supabase if configured, else use mock URL
      if (isSupabaseConfigured && photoFile) {
        try {
          const fileBuffer = Buffer.from(await photoFile.arrayBuffer());
          const path = `${referenceCode}/${idx}_photo_${Date.now()}_${photoFile.name}`;
          const { error: uploadError } = await supabaseAdmin.storage
            .from("visa-documents")
            .upload(path, fileBuffer, {
              contentType: photoFile.type,
              upsert: true,
            });

          if (!uploadError) {
            const { data } = supabaseAdmin.storage
              .from("visa-documents")
              .getPublicUrl(path);
            photoUrl = data.publicUrl;
          }
        } catch (err) {
          console.error("Photo upload failed:", err);
        }
      }

      // Create VisaApplicant record
      await prisma.visaApplicant.create({
        data: {
          applicationId: application.id,
          fullName,
          passportNumber,
          dateOfBirth: new Date(dateOfBirthStr),
          gender,
          passportScanUrl,
          photoUrl,
        },
      });
    }

    return NextResponse.json({ referenceCode }, { status: 201 });
  } catch (error) {
    console.error("Application creation error:", error);
    return NextResponse.json({ error: "Failed to submit visa application" }, { status: 500 });
  }
}
