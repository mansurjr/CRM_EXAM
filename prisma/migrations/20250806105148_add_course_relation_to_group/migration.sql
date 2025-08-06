/*
  Warnings:

  - You are about to drop the column `level` on the `Group` table. All the data in the column will be lost.
  - You are about to drop the `CoursePayment` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `courseId` to the `Group` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Course" DROP CONSTRAINT "Course_groupId_fkey";

-- DropForeignKey
ALTER TABLE "public"."CoursePayment" DROP CONSTRAINT "CoursePayment_courseId_fkey";

-- DropForeignKey
ALTER TABLE "public"."CoursePayment" DROP CONSTRAINT "CoursePayment_studentId_fkey";

-- AlterTable
ALTER TABLE "public"."Group" DROP COLUMN "level",
ADD COLUMN     "courseId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "public"."CoursePayment";

-- AddForeignKey
ALTER TABLE "public"."Group" ADD CONSTRAINT "Group_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "public"."Course"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
