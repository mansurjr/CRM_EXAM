// src/student/dto/create-student.dto.ts
import { InputType, Field, Int } from "@nestjs/graphql";
import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsDateString, IsOptional, IsInt } from "class-validator";

@InputType()
export class CreateStudentDto {
  @ApiProperty()
  @Field()
  @IsString()
  fullName: string;

  @ApiProperty()
  @Field()
  @IsString()
  phone: string;

  @ApiProperty()
  @Field()
  @IsDateString()
  birthDate: string;

  @ApiProperty({ required: false })
  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  enrolledAt?: string;

  @ApiProperty({ required: false })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  groupId?: number;
}
