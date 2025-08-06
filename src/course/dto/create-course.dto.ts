import { InputType, Field, Int } from "@nestjs/graphql";
import { IsString, IsInt, IsOptional } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

@InputType("CreateCourseInput")
export class CreateCourseDto {
  @ApiProperty({ example: "IELTS Preparation", description: "Course name" })
  @Field()
  @IsString()
  name: string;

  @ApiProperty({
    example: "Covers reading, writing, speaking, and listening.",
    required: false,
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 500000, description: "Course price in UZS" })
  @Field(() => Int)
  @IsInt()
  price: number;

  @ApiProperty({ example: 1, description: "Group ID the course is tied to" })
  @Field(() => Int)
  @IsInt()
  groupId: number;
}
