/*
  Warnings:

  - A unique constraint covering the columns `[groupId,teacherId]` on the table `GroupTeacher` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "public"."Attendance" ALTER COLUMN "status" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "GroupTeacher_groupId_teacherId_key" ON "public"."GroupTeacher"("groupId", "teacherId");
