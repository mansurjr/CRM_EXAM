/*
  Warnings:

  - You are about to drop the column `birthDate` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `enrolledAt` on the `Student` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[uniqueId]` on the table `Student` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `uniqueId` to the `Student` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Student" DROP COLUMN "birthDate",
DROP COLUMN "enrolledAt",
ADD COLUMN     "uniqueId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Student_uniqueId_key" ON "public"."Student"("uniqueId");
