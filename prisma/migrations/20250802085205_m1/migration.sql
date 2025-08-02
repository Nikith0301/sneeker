-- CreateEnum
CREATE TYPE "public"."LeadStatus" AS ENUM ('INVALID', 'VALID', 'CALLBACK', 'ENQUIRY');

-- CreateEnum
CREATE TYPE "public"."PayMethod" AS ENUM ('CASH', 'ONLINE');

-- CreateEnum
CREATE TYPE "public"."OrderStatus" AS ENUM ('COMPLETED', 'PENDING', 'CANCELLED');

-- CreateEnum
CREATE TYPE "public"."SourcePlatform" AS ENUM ('WATTSAPP', 'B_P', 'CALLCENTER', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."Services" AS ENUM ('CLEANING', 'ELECTRIC', 'CAR_WASH', 'PLUMBING', 'NA');

-- CreateTable
CREATE TABLE "public"."Lead" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "lead_status" "public"."LeadStatus",
    "source" "public"."SourcePlatform",
    "comments" TEXT,
    "address" TEXT,
    "pincode" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Order" (
    "orderId" TEXT NOT NULL,
    "leadId" TEXT NOT NULL,
    "service" TEXT,
    "subservice" TEXT,
    "date" TIMESTAMP(3) NOT NULL,
    "revenue" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "vendor" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "profit" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "status" "public"."OrderStatus",
    "payment" "public"."PayMethod" NOT NULL DEFAULT 'CASH',
    "discount" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("orderId")
);

-- CreateTable
CREATE TABLE "public"."Expense" (
    "id" TEXT NOT NULL,
    "type" TEXT,
    "amount" DOUBLE PRECISION,
    "comments" TEXT,
    "date" TIMESTAMP(3),

    CONSTRAINT "Expense_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Lead_phone_key" ON "public"."Lead"("phone");

-- AddForeignKey
ALTER TABLE "public"."Order" ADD CONSTRAINT "Order_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "public"."Lead"("id") ON DELETE CASCADE ON UPDATE CASCADE;
