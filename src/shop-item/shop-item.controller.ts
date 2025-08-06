import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from "@nestjs/common";
import { ShopItemsService } from "./shop-item.service";
import { CreateShopItemDto } from "./dto/create-shop-item.dto";
import { UpdateShopItemDto } from "./dto/update-shop-item.dto";
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";

@ApiTags("ShopItems")
@Controller("shop-items")
export class ShopItemsController {
  constructor(private readonly shopItemsService: ShopItemsService) {}

  @Post()
  @ApiOperation({ summary: "Create shop item" })
  create(@Body() dto: CreateShopItemDto) {
    return this.shopItemsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "Get all shop items" })
  findAll() {
    return this.shopItemsService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get shop item by ID" })
  @ApiParam({ name: "id", type: Number })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.shopItemsService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update shop item" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateShopItemDto
  ) {
    return this.shopItemsService.update(id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete shop item" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.shopItemsService.remove(id);
  }
}
