-- CreateEnum
CREATE TYPE "ApplicationStatus" AS ENUM ('SUBMITTED', 'PROCESSING', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "VisaType" AS ENUM ('TOURIST_14_SINGLE', 'TOURIST_30_SINGLE', 'TOURIST_30_MULTI', 'TOURIST_60_SINGLE', 'TRANSIT_96_SINGLE');

-- CreateTable
CREATE TABLE "VisaApplication" (
    "id" TEXT NOT NULL,
    "referenceCode" TEXT NOT NULL,
    "status" "ApplicationStatus" NOT NULL DEFAULT 'SUBMITTED',
    "visaType" "VisaType" NOT NULL,
    "intendedEntry" TIMESTAMP(3) NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "totalFee" DOUBLE PRECISION NOT NULL,
    "statusNote" TEXT,
    "visaPdfUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VisaApplication_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VisaApplicant" (
    "id" TEXT NOT NULL,
    "applicationId" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "passportNumber" TEXT NOT NULL,
    "nationality" TEXT NOT NULL DEFAULT '',
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "gender" TEXT NOT NULL,
    "passportScanUrl" TEXT NOT NULL,
    "photoUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "VisaApplicant_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "VisaApplication_referenceCode_key" ON "VisaApplication"("referenceCode");

-- CreateIndex
CREATE INDEX "VisaApplication_referenceCode_idx" ON "VisaApplication"("referenceCode");

-- CreateIndex
CREATE INDEX "VisaApplication_email_idx" ON "VisaApplication"("email");

-- AddForeignKey
ALTER TABLE "VisaApplicant" ADD CONSTRAINT "VisaApplicant_applicationId_fkey" FOREIGN KEY ("applicationId") REFERENCES "VisaApplication"("id") ON DELETE CASCADE ON UPDATE CASCADE;
