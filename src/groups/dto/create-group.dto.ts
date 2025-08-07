// src/groups/dto/create-group.dto.ts
import {
  IsString,
  IsDateString,
  IsBoolean,
  IsInt,
  IsArray,
  ArrayNotEmpty,
  IsMilitaryTime,
  ArrayMinSize,
  ArrayMaxSize,
} from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateGroupDto {
  @ApiProperty({ example: "Group A2", description: "Name of the group" })
  @IsString()
  name: string;

  @ApiProperty({ example: 1, description: "Course ID" })
  @IsInt()
  courseId: number;

  @ApiProperty({
    example: "2025-09-01",
    description: "Start date of the group in ISO format",
  })
  @IsDateString()
  startDate: string;

  @ApiProperty({
    example: "2026-01-15",
    description: "End date of the group in ISO format",
  })
  @IsDateString()
  endDate: string;

  @ApiProperty({
    example: [1, 3, 5],
    description: "Weekdays as numbers (1 = Monday, 7 = Sunday)",
  })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMinSize(1)
  @ArrayMaxSize(7)
  @IsInt({ each: true })
  schedule: number[];

  @ApiProperty({
    example: "10:00",
    description: "Lesson start time in HH:mm format",
  })
  @IsString()
  @IsMilitaryTime()
  lessonStartTime: string;

  @ApiProperty({
    example: "11:30",
    description: "Lesson end time in HH:mm format",
  })
  @IsString()
  @IsMilitaryTime()
  lessonEndTime: string;

  @ApiProperty({ example: true, description: "Whether the group is active" })
  @IsBoolean()
  isActive: boolean;

  @ApiProperty({
    example: [1, 2],
    required: false,
    description: "Optional list of teacher IDs to assign to the group",
  })
  @IsArray()
  @IsInt({ each: true })
  teacherIds?: number[];
}
