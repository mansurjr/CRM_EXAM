import { InputType, PartialType, Field, Int } from "@nestjs/graphql";
import { CreateLeadDto } from "./create-lead.dto";
import { ApiPropertyOptional } from "@nestjs/swagger";
import { IsOptional, IsString, IsArray, IsInt } from "class-validator";

@InputType("UpdateLeadInput") 
export class UpdateLeadDto extends PartialType(CreateLeadDto) {
  @ApiPropertyOptional({ example: "Jane Doe" })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  fullName?: string;

  @ApiPropertyOptional({ example: "+998909999999" })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiPropertyOptional({ example: "Facebook" })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  source?: string;

  @ApiPropertyOptional({ example: "In Progress" })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiPropertyOptional({ example: "Follow-up needed" })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  comment?: string;

  @ApiPropertyOptional({
    example: [5, 6],
    description: "Updated list of trial lesson IDs",
  })
  @Field(() => [Int], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  trialLessonIds?: number[];
}
