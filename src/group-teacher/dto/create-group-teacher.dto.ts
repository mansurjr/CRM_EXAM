import { InputType, Field, Int } from "@nestjs/graphql";
import { ApiProperty } from "@nestjs/swagger";
import { IsInt } from "class-validator";

@InputType("CreateGroupTeacherInput")
export class CreateGroupTeacherDto {
  @ApiProperty({ example: 1, description: "Group ID" })
  @Field(() => Int)
  @IsInt()
  groupId: number;

  @ApiProperty({ example: 3, description: "Teacher ID" })
  @Field(() => Int)
  @IsInt()
  teacherId: number;
}
