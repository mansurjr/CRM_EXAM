import { Module } from "@nestjs/common";
import { StudentShopPurchaseService } from "./student-shops.service";
import { StudentShopPurchaseController } from "./student-shops.controller";
import { StudentShopPurchaseResolver } from "./student-shop.resolver";

@Module({
  controllers: [StudentShopPurchaseController],
  providers: [StudentShopPurchaseService, StudentShopPurchaseResolver],
})
export class StudentShopsModule {}
