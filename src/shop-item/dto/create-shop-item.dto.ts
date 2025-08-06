import { InputType, Field, Int } from "@nestjs/graphql";
import { IsString, IsOptional, IsInt, IsBoolean } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

@InputType()
export class CreateShopItemDto {
  @ApiProperty({ example: "Notebook", description: "Name of the shop item" })
  @Field()
  @IsString()
  name: string;

  @ApiPropertyOptional({
    example: "A lined notebook",
    description: "Optional item description",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 5000,
    description: "Price in sum or desired currency",
  })
  @Field(() => Int)
  @IsInt()
  price: number;

  @ApiPropertyOptional({
    example: 100,
    description: "Number of items in stock",
  })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  stock?: number;

  @ApiPropertyOptional({
    example: true,
    description: "Whether the item is active or not",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
