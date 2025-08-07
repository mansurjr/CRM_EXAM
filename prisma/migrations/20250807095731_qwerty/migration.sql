/*
  Warnings:

  - A unique constraint covering the columns `[resetLink]` on the table `Student` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[resetLink]` on the table `Teacher` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[resetLink]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "public"."Student" ADD COLUMN     "resetLink" TEXT;

-- AlterTable
ALTER TABLE "public"."Teacher" ADD COLUMN     "resetLink" TEXT;

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN     "resetLink" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Student_resetLink_key" ON "public"."Student"("resetLink");

-- CreateIndex
CREATE UNIQUE INDEX "Teacher_resetLink_key" ON "public"."Teacher"("resetLink");

-- CreateIndex
CREATE UNIQUE INDEX "User_resetLink_key" ON "public"."User"("resetLink");
