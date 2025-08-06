import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateShopItemDto } from "./dto/create-shop-item.dto";
import { UpdateShopItemDto } from "./dto/update-shop-item.dto";

@Injectable()
export class ShopItemsService {
  private readonly logger = new Logger(ShopItemsService.name);

  constructor(private prisma: PrismaService) {}

  async create(data: CreateShopItemDto) {
    this.logger.log("Creating shop item...");
    try {
      return await this.prisma.shopItem.create({ data });
    } catch (err) {
      this.logger.error("Failed to create shop item", err.stack);
      throw new InternalServerErrorException("Could not create shop item");
    }
  }

  async findAll() {
    return this.prisma.shopItem.findMany({
      include: { purchases: true },
    });
  }

  async findOne(id: number) {
    const item = await this.prisma.shopItem.findUnique({
      where: { id },
      include: { purchases: true },
    });

    if (!item) {
      throw new NotFoundException(`ShopItem ${id} not found`);
    }

    return item;
  }

  async update(id: number, data: UpdateShopItemDto) {
    try {
      return await this.prisma.shopItem.update({
        where: { id },
        data,
      });
    } catch (err) {
      this.logger.error(`Update failed for ShopItem ${id}`, err.stack);
      if (err.code === "P2025") {
        throw new NotFoundException(`ShopItem ${id} not found`);
      }
      throw new InternalServerErrorException("Could not update shop item");
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.shopItem.delete({ where: { id } });
      return { success: true };
    } catch (err) {
      this.logger.error(`Delete failed for ShopItem ${id}`, err.stack);
      if (err.code === "P2025") {
        throw new NotFoundException(`ShopItem ${id} not found`);
      }
      throw new InternalServerErrorException("Could not delete shop item");
    }
  }
}
