/*
  Warnings:

  - You are about to drop the `LeadTrialLesson` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Attendance" DROP CONSTRAINT "Attendance_studentId_fkey";

-- DropForeignKey
ALTER TABLE "public"."LeadTrialLesson" DROP CONSTRAINT "LeadTrialLesson_leadId_fkey";

-- DropForeignKey
ALTER TABLE "public"."LeadTrialLesson" DROP CONSTRAINT "LeadTrialLesson_lessonId_fkey";

-- AlterTable
ALTER TABLE "public"."Attendance" ADD COLUMN     "groupId" INTEGER,
ADD COLUMN     "leadId" INTEGER,
ALTER COLUMN "studentId" DROP NOT NULL;

-- DropTable
DROP TABLE "public"."LeadTrialLesson";

-- CreateIndex
CREATE INDEX "Attendance_studentId_idx" ON "public"."Attendance"("studentId");

-- CreateIndex
CREATE INDEX "Attendance_leadId_idx" ON "public"."Attendance"("leadId");

-- CreateIndex
CREATE INDEX "Attendance_groupId_idx" ON "public"."Attendance"("groupId");

-- CreateIndex
CREATE INDEX "Attendance_lessonId_idx" ON "public"."Attendance"("lessonId");

-- AddForeignKey
ALTER TABLE "public"."Attendance" ADD CONSTRAINT "Attendance_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "public"."Student"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Attendance" ADD CONSTRAINT "Attendance_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "public"."Lead"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Attendance" ADD CONSTRAINT "Attendance_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "public"."Group"("id") ON DELETE SET NULL ON UPDATE CASCADE;
