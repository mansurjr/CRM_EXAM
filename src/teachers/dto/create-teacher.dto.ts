import { InputType, Field, registerEnumType } from "@nestjs/graphql";
import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsPhoneNumber,
  IsEmail,
} from "class-validator";
import { TeacherRole } from "@prisma/client";
import { ApiProperty } from "@nestjs/swagger";

registerEnumType(TeacherRole, { name: "TeacherRole" });

@InputType()
export class CreateTeacherInput {
  @Field()
  @ApiProperty({ example: "John Doe" })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @Field()
  @ApiProperty({ example: "+998901234567" })
  @IsPhoneNumber()
  phone: string;

  @Field()
  @ApiProperty({ example: "john.doe@example.com" })
  @IsEmail()
  email: string;

  @Field(() => TeacherRole)
  @ApiProperty({ enum: TeacherRole, example: TeacherRole.TEACHER })
  @IsEnum(TeacherRole)
  role: TeacherRole;
}
