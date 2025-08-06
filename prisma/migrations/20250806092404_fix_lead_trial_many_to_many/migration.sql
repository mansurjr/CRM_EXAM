/*
  Warnings:

  - You are about to drop the column `groupId` on the `Lead` table. All the data in the column will be lost.
  - You are about to drop the column `trialLessonId` on the `Lead` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Lead" DROP CONSTRAINT "Lead_trialLessonId_fkey";

-- AlterTable
ALTER TABLE "public"."Lead" DROP COLUMN "groupId",
DROP COLUMN "trialLessonId";

-- CreateTable
CREATE TABLE "public"."LeadTrialLesson" (
    "id" SERIAL NOT NULL,
    "leadId" INTEGER NOT NULL,
    "lessonId" INTEGER NOT NULL,
    "comment" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LeadTrialLesson_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LeadTrialLesson_leadId_lessonId_key" ON "public"."LeadTrialLesson"("leadId", "lessonId");

-- AddForeignKey
ALTER TABLE "public"."LeadTrialLesson" ADD CONSTRAINT "LeadTrialLesson_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "public"."Lead"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."LeadTrialLesson" ADD CONSTRAINT "LeadTrialLesson_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "public"."Lesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
