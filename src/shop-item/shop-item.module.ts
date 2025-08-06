import { Module } from "@nestjs/common";
import { ShopItemsService } from "./shop-item.service";
import { ShopItemsController } from "./shop-item.controller";
import { ShopItemsResolver } from "./shop-item.resolver";

@Module({
  controllers: [ShopItemsController],
  providers: [ShopItemsService, ShopItemsResolver],
})
export class ShopItemModule {}
