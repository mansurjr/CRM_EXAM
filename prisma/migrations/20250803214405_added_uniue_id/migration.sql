/*
  Warnings:

  - A unique constraint covering the columns `[uniqueId]` on the table `Teacher` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `uniqueId` to the `Teacher` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Teacher" ADD COLUMN     "uniqueId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Teacher_uniqueId_key" ON "public"."Teacher"("uniqueId");
