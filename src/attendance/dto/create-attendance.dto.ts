import { InputType, Field, Int } from "@nestjs/graphql";
import { IsInt, IsEnum } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { AttendanceStatus } from "@prisma/client";

@InputType()
export class CreateAttendanceDto {
  @ApiProperty({ example: 1 })
  @Field(() => Int)
  @IsInt()
  studentId: number;

  @ApiProperty({ example: 2 })
  @Field(() => Int)
  @IsInt()
  lessonId: number;

  @ApiProperty({ example: "PRESENT", enum: AttendanceStatus })
  @Field(() => String)
  @IsEnum(AttendanceStatus)
  status: AttendanceStatus;
}
