-- CreateTable
CREATE TABLE "public"."Submission" (
    "id" SERIAL NOT NULL,
    "aadhaar_number" TEXT NOT NULL,
    "entrepreneur_name" TEXT NOT NULL,
    "organisation_type" TEXT NOT NULL,
    "pan_number" TEXT NOT NULL,
    "pin_code" TEXT,
    "city" TEXT,
    "state" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Submission_pkey" PRIMARY KEY ("id")
);
