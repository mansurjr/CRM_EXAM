import { InputType, Field, PartialType } from "@nestjs/graphql";
import { CreateTeacherInput } from "./create-teacher.dto";
import { IsBoolean, IsOptional } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

@InputType()
export class UpdateTeacherInput extends PartialType(CreateTeacherInput) {
  @Field({ nullable: true })
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
