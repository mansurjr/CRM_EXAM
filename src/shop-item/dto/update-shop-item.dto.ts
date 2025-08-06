import { InputType, Field, Int, PartialType } from "@nestjs/graphql";
import { CreateShopItemDto } from "./create-shop-item.dto";
import { IsInt, IsOptional, IsString, IsBoolean } from "class-validator";
import { ApiPropertyOptional } from "@nestjs/swagger";

@InputType()
export class UpdateShopItemDto extends PartialType(CreateShopItemDto) {
  @ApiPropertyOptional({
    example: "Notebook",
    description: "Updated name of the shop item",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({
    example: "A lined notebook for writing",
    description: "Updated description",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 5500, description: "Updated price" })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  price?: number;

  @ApiPropertyOptional({
    example: 80,
    description: "Updated stock count",
  })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  stock?: number;

  @ApiPropertyOptional({
    example: false,
    description: "Set to false if the item should be inactive",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
