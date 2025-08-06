import { InputType, Field, Int, PartialType } from "@nestjs/graphql";
import { IsInt, IsOptional, IsString, IsDateString } from "class-validator";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { CreateLessonDto } from "./create-lesson.dto";

@InputType()
export class UpdateLessonDto extends PartialType(CreateLessonDto) {
  @ApiPropertyOptional({
    example: "Present Perfect",
    description: "Lesson topic",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  topic?: string;

  @ApiPropertyOptional({ example: 1, description: "Group ID" })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  groupId?: number;

  @ApiPropertyOptional({ example: 3, description: "Teacher ID" })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  teacherId?: number;

  @ApiPropertyOptional({
    example: "2025-08-09T15:30:00Z",
    description: "Updated lesson date",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsDateString()
  date?: Date;

  @ApiPropertyOptional({ example: "Grammar explanation", description: "Notes" })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  notes?: string;
}
