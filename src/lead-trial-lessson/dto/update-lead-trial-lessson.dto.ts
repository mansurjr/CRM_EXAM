import { InputType, Field, Int, PartialType } from "@nestjs/graphql";
import { CreateLeadTrialLessonDto } from "./create-lead-trial-lessson.dto";
import { IsOptional, IsString, IsInt } from "class-validator";
import { ApiPropertyOptional } from "@nestjs/swagger";

@InputType("UpdateLeadTrialLessonInput") // GraphQL naming
export class UpdateLeadTrialLessonDto extends PartialType(
  CreateLeadTrialLessonDto
) {
  @ApiPropertyOptional({ example: 1 })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  leadId?: number;

  @ApiPropertyOptional({ example: 5 })
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  lessonId?: number;

  @ApiPropertyOptional({ example: "Yo'q", description: "Updated comment" })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  comment?: string;
}
