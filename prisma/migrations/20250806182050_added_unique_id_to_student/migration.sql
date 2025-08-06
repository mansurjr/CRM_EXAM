/*
  Warnings:

  - Added the required column `password` to the `Student` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "public"."Student_phone_key";

-- AlterTable
ALTER TABLE "public"."Student" ADD COLUMN     "password" TEXT NOT NULL;
