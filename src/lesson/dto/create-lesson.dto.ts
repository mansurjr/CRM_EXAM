import { InputType, Field, Int } from "@nestjs/graphql";
import { IsInt, IsString, IsOptional, IsDateString } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

@InputType("CreateLessonInput")
export class CreateLessonDto {
  @ApiProperty({ example: "Past Simple Tense", description: "Lesson topic" })
  @Field()
  @IsString()
  topic: string;

  @ApiProperty({ example: 1, description: "Group ID" })
  @Field(() => Int)
  @IsInt()
  groupId: number;

  @ApiProperty({ example: 3, description: "Teacher ID" })
  @Field(() => Int)
  @IsInt()
  teacherId: number;

  @ApiProperty({ example: "2025-08-07T10:00:00Z", description: "Lesson date" })
  @Field()
  @IsDateString()
  date: Date;

  @ApiPropertyOptional({
    example: "Revision and quiz",
    description: "Optional notes",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  notes?: string;
}
