import { InputType, Field, Int } from "@nestjs/graphql";
import { ApiProperty } from "@nestjs/swagger";
import { IsInt } from "class-validator";

@InputType("UpdateGroupTeacherInput")
export class UpdateGroupTeacherDto {
  @ApiProperty({ example: 1, description: "Current group ID" })
  @Field(() => Int)
  @IsInt()
  groupId: number;

  @ApiProperty({ example: 3, description: "Current teacher ID" })
  @Field(() => Int)
  @IsInt()
  teacherId: number;

  @ApiProperty({ example: 2, description: "New group ID" })
  @Field(() => Int)
  @IsInt()
  newGroupId: number;

  @ApiProperty({ example: 4, description: "New teacher ID" })
  @Field(() => Int)
  @IsInt()
  newTeacherId: number;
}
