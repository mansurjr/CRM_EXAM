import { InputType, Field, Int } from "@nestjs/graphql";
import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsOptional, IsInt, IsEmail, Matches } from "class-validator";

@InputType()
export class CreateStudentDto {
  @ApiProperty({ example: "John Doe", description: "Full name of the student" })
  @Field()
  @IsString()
  fullName: string;

  @ApiProperty({
    example: "+998901234567",
    description: "Phone number of the student",
  })
  @Field()
  @IsString()
  @Matches(/^\+?\d{9,15}$/, {
    message: "Phone number must be valid",
  })
  phone: string;

  @ApiProperty({
    example: "john@example.com",
    description: "Email of the student (optional)",
    required: false,
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsEmail({}, { message: "Invalid email format" })
  email?: string;

  @ApiProperty({
    example: 1,
    description: "ID of the group (optional)",
    required: false,
  })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  groupId?: number;
}
