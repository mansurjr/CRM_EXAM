-- AlterTable
ALTER TABLE "public"."Group" ADD COLUMN     "monthlyFee" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "public"."Payment" ADD COLUMN     "month" TEXT;
