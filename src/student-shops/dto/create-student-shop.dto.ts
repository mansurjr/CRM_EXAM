import { InputType, Field, Int } from "@nestjs/graphql";
import { ApiProperty } from "@nestjs/swagger";
import { IsInt } from "class-validator";

@InputType()
export class CreateStudentShopDto {
  @ApiProperty({ example: 1, description: "Student ID" })
  @Field(() => Int)
  @IsInt()
  studentId: number;

  @ApiProperty({ example: 2, description: "Shop item ID" })
  @Field(() => Int)
  @IsInt()
  shopItemId: number;
}
