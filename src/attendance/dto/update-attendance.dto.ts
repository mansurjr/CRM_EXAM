import { PartialType } from "@nestjs/mapped-types";
import { CreateAttendanceDto } from "./create-attendance.dto";
import { InputType, Field } from "@nestjs/graphql";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsOptional } from "class-validator";
import { AttendanceStatus } from "@prisma/client";

@InputType()
export class UpdateAttendanceDto extends PartialType(CreateAttendanceDto) {
  @ApiPropertyOptional({ example: "ABSENT", enum: AttendanceStatus })
  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsEnum(AttendanceStatus)
  status?: AttendanceStatus;
}
