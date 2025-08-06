import { InputType, Field, Int } from "@nestjs/graphql";
import { IsInt, IsOptional, IsString } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

@InputType("CreateLeadTrialLessonInput")
export class CreateLeadTrialLessonDto {
  @ApiProperty({ example: 1, description: "ID of the lead" })
  @Field(() => Int)
  @IsInt()
  leadId: number;

  @ApiProperty({ example: 5, description: "ID of the lesson" })
  @Field(() => Int)
  @IsInt()
  lessonId: number;

  @ApiPropertyOptional({
    example: "Keldi",
    description: "Comment about attendance",
  })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  comment?: string;
}
