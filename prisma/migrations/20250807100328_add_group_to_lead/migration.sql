-- AlterTable
ALTER TABLE "public"."Lead" ADD COLUMN     "groupId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."Lead" ADD CONSTRAINT "Lead_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "public"."Group"("id") ON DELETE SET NULL ON UPDATE CASCADE;
