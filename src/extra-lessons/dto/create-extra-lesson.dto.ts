import { InputType, Field, Int } from "@nestjs/graphql";
import { IsString, IsDateString, IsInt, IsOptional } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

@InputType()
export class CreateExtraLessonDto {
  @ApiProperty()
  @Field()
  @IsString()
  topic: string;

  @ApiProperty()
  @Field()
  @IsDateString()
  date: string;

  @ApiProperty()
  @Field(() => Int)
  @IsInt()
  studentId: number;

  @ApiProperty()
  @Field(() => Int)
  @IsInt()
  teacherId: number;

  @ApiProperty({ required: false })
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  notes?: string;
}
