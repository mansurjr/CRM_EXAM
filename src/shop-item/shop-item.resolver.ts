import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { ShopItemsService } from "./shop-item.service";
import { ShopItem } from "./entities/shop-item.entity";
import { CreateShopItemDto } from "./dto/create-shop-item.dto";
import { UpdateShopItemDto } from "./dto/update-shop-item.dto";
import {
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from "@nestjs/common";

@Resolver(() => ShopItem)
export class ShopItemsResolver {
  private readonly logger = new Logger(ShopItemsResolver.name);

  constructor(private readonly shopItemsService: ShopItemsService) {}

  @Mutation(() => ShopItem)
  async createShopItem(@Args("input") input: CreateShopItemDto) {
    this.logger.log("Creating new shop item...");
    try {
      return await this.shopItemsService.create(input);
    } catch (error) {
      this.logger.error("Failed to create shop item", error.stack);
      throw new InternalServerErrorException("Failed to create shop item");
    }
  }

  @Query(() => [ShopItem], { name: "getAllShopItems" })
  async findAll() {
    this.logger.log("Fetching all shop items...");
    try {
      return await this.shopItemsService.findAll();
    } catch (error) {
      this.logger.error("Failed to fetch shop items", error.stack);
      throw new InternalServerErrorException("Failed to fetch shop items");
    }
  }

  @Query(() => ShopItem, { name: "getShopItem" })
  async findOne(@Args("id", { type: () => Int }) id: number) {
    this.logger.log(`Fetching shop item with ID: ${id}`);
    try {
      const item = await this.shopItemsService.findOne(id);
      if (!item) {
        this.logger.warn(`Shop item with ID ${id} not found`);
        throw new NotFoundException(`Shop item with ID ${id} not found`);
      }
      return item;
    } catch (error) {
      this.logger.error(`Failed to fetch shop item ID ${id}`, error.stack);
      throw error instanceof NotFoundException
        ? error
        : new InternalServerErrorException("Error fetching shop item");
    }
  }

  @Mutation(() => ShopItem)
  async updateShopItem(
    @Args("id", { type: () => Int }) id: number,
    @Args("input") input: UpdateShopItemDto
  ) {
    this.logger.log(`Updating shop item ID: ${id}`);
    try {
      return await this.shopItemsService.update(id, input);
    } catch (error) {
      this.logger.error(`Failed to update shop item ID ${id}`, error.stack);
      if (error.code === "P2025") {
        throw new NotFoundException(`Shop item with ID ${id} not found`);
      }
      throw new InternalServerErrorException("Failed to update shop item");
    }
  }

  @Mutation(() => Boolean)
  async removeShopItem(@Args("id", { type: () => Int }) id: number) {
    this.logger.log(`Removing shop item ID: ${id}`);
    try {
      await this.shopItemsService.remove(id);
      return true;
    } catch (error) {
      this.logger.error(`Failed to remove shop item ID ${id}`, error.stack);
      if (error.code === "P2025") {
        throw new NotFoundException(`Shop item with ID ${id} not found`);
      }
      throw new InternalServerErrorException("Failed to remove shop item");
    }
  }
}
