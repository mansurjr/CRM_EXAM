import { InputType, Field, Int, PartialType } from "@nestjs/graphql";
import { CreateCourseDto } from "./create-course.dto";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, IsInt } from "class-validator";

@InputType("UpdateCourseInput")
export class UpdateCourseDto extends PartialType(CreateCourseDto) {
  @ApiPropertyOptional({ example: "Updated Course Name" })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ example: "New description" })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ example: 800000 })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  price?: number;

  @ApiPropertyOptional({ example: 2 })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  groupId?: number;
}
