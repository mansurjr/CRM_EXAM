import { InputType, Field, registerEnumType } from "@nestjs/graphql";
import {
  IsString,
  IsPhoneNumber,
  IsEnum,
  IsNotEmpty,
  IsEmail,
} from "class-validator";
import { Role } from "@prisma/client";
import { ApiProperty } from "@nestjs/swagger";

registerEnumType(Role, { name: "Role" });

@InputType()
export class CreateUserInput {
  @ApiProperty({ example: "John Doe" })
  @Field()
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: "+998901234567" })
  @Field()
  @IsPhoneNumber()
  @IsNotEmpty()
  phone: string;

  @ApiProperty({ example: "john@example.com" })
  @Field()
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ enum: Role, example: Role.ADMIN })
  @Field(() => Role)
  @IsEnum(Role)
  role: Role;
}
