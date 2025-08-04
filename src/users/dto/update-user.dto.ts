import { InputType, Field } from "@nestjs/graphql";
import { IsString, IsPhoneNumber, IsEnum, IsOptional } from "class-validator";
import { Role } from "@prisma/client";
import { ApiPropertyOptional } from "@nestjs/swagger";

@InputType()
export class UpdateUserInput {
  @ApiPropertyOptional({ example: "John Doe" })
  @Field({ nullable: true })
  @IsString()
  @IsOptional()
  fullName?: string;

  @ApiPropertyOptional({ example: "+998901234567" })
  @Field({ nullable: true })
  @IsPhoneNumber()
  @IsOptional()
  phone?: string;

  @ApiPropertyOptional({ enum: Role, example: Role.ADMIN })
  @Field(() => Role, { nullable: true })
  @IsEnum(Role)
  @IsOptional()
  role?: Role;
}
