/*
  Warnings:

  - You are about to drop the column `month` on the `Payment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Payment" DROP COLUMN "month";

-- AlterTable
ALTER TABLE "public"."ShopItem" ADD COLUMN     "stock" INTEGER NOT NULL DEFAULT 0;
