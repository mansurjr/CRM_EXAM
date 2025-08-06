export class CreateTeacherDto {}
import { InputType, Field, registerEnumType } from "@nestjs/graphql";
import { IsString, IsNotEmpty, IsEnum, IsPhoneNumber } from "class-validator";
import { TeacherRole } from "@prisma/client";
import { ApiProperty } from "@nestjs/swagger";

registerEnumType(TeacherRole, { name: "TeacherRole" });

@InputType()
export class CreateTeacherInput {

  @Field()
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @Field()
  @ApiProperty()
  @IsPhoneNumber()
  phone: string;

  @Field(() => TeacherRole)
  @ApiProperty({ enum: TeacherRole })
  @IsEnum(TeacherRole)
  role: TeacherRole;
}