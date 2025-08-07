import { IsEnum, IsInt } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { AttendanceStatus } from "@prisma/client";

export class UpdateAttendanceStatusDto {
  @ApiProperty({ example: 1, description: "ID of the student" })
  @IsInt()
  studentId: number;

  @ApiProperty({ example: 10, description: "ID of the lesson" })
  @IsInt()
  lessonId: number;

  @ApiProperty({
    enum: AttendanceStatus,
    enumName: "AttendanceStatus",
    description: "Attendance status: present, absent, or late",
    example: AttendanceStatus.PRESENT,
  })
  @IsEnum(AttendanceStatus)
  status: AttendanceStatus;
}
