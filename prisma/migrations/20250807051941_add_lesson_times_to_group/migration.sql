/*
  Warnings:

  - Added the required column `lessonEndTime` to the `Group` table without a default value. This is not possible if the table is not empty.
  - Added the required column `lessonStartTime` to the `Group` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Group" ADD COLUMN     "lessonEndTime" TEXT NOT NULL,
ADD COLUMN     "lessonStartTime" TEXT NOT NULL;
