import {
  InputType,
  PartialType,
  Field,
  Int,
  registerEnumType,
} from "@nestjs/graphql";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsInt, IsEnum } from "class-validator";
import { CreateStudentShopDto } from "./create-student-shop.dto";
import { PurchaseStatus } from "@prisma/client";

registerEnumType(PurchaseStatus, {
  name: "PurchaseStatus",
  description: "Status of the student's purchase",
});

@InputType()
export class UpdateStudentShopDto extends PartialType(CreateStudentShopDto) {
  @ApiPropertyOptional({ example: 1, description: "Student ID" })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  studentId?: number;

  @ApiPropertyOptional({ example: 2, description: "Shop Item ID" })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  shopItemId?: number;

  @ApiPropertyOptional({ enum: PurchaseStatus, description: "Status" })
  @Field(() => PurchaseStatus, { nullable: true })
  @IsOptional()
  @IsEnum(PurchaseStatus)
  status?: PurchaseStatus;
}
