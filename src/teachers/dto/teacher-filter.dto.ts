import { InputType, Field, Int } from "@nestjs/graphql";
import {
  IsString,
  IsOptional,
  IsBoolean,
  IsInt,
  Min,
  IsIn,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Transform } from "class-transformer";

@InputType()
export class TeacherFilterInput {
  @Field(() => Int, { nullable: true })
  @ApiProperty({ required: false })
  @IsInt()
  @Min(0)
  @IsOptional()
  skip?: number;

  @Field(() => Int, { nullable: true })
  @ApiProperty({ required: false })
  @IsInt()
  @Min(1)
  @IsOptional()
  take?: number;

  @Field({ nullable: true })
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  fullName?: string;

  @Field({ nullable: true })
  @ApiProperty({ required: false })
  @Transform(({ value }) => value === "true")
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @Field({ nullable: true })
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  @IsIn(["fullName", "createdAt", "updatedAt"])
  sortBy?: string;

  @Field({ nullable: true })
  @ApiProperty({ required: false, enum: ["asc", "desc"] })
  @IsString()
  @IsOptional()
  @IsIn(["asc", "desc"])
  sortOrder?: string;
}
