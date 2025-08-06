import { InputType, Field, Int } from "@nestjs/graphql";
import {
  IsString,
  IsOptional,
  IsArray,
  ArrayNotEmpty,
  IsInt,
  IsMobilePhone,
  IsIn,
} from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

@InputType("CreateLeadInput")
export class CreateLeadDto {
  @ApiProperty({ example: "John Doe", description: "Full name of the lead" })
  @Field()
  @IsString()
  fullName: string;

  @ApiProperty({
    example: "+998901234567",
    description: "Phone number of the lead",
  })
  @Field()
  @IsString()
  @IsMobilePhone("uz-UZ", {}, { message: "Phone number is not valid" })
  phone: string;

  @ApiProperty({
    example: "Instagram",
    description: "Lead source (e.g. Instagram, website)",
  })
  @Field()
  @IsString()
  source: string;

  @ApiProperty({ example: "New", description: "Status of the lead" })
  @Field()
  @IsString()
  status: string;

  @ApiPropertyOptional({
    example: "Interested in evening lessons",
    description: "Optional comment",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  comment?: string;

  @ApiPropertyOptional({
    example: [3, 4],
    description: "List of trial lesson IDs to assign to this lead (optional)",
  })
  @Field(() => [Int], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  trialLessonIds?: number[];
}
