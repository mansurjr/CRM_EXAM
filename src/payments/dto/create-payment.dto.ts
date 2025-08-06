import { InputType, Int, Field } from "@nestjs/graphql";
import { IsInt, IsString, IsOptional, IsDateString } from "class-validator";

@InputType()
export class CreatePaymentInput {
  @Field(() => Int)
  @IsInt({ message: "studentId must be an integer" })
  studentId: number;

  @Field(() => Int)
  @IsInt({ message: "amount must be an integer" })
  amount: number;

  @Field()
  @IsString({ message: "type must be a string" })
  type: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString({ message: "month must be a string if provided" })
  month?: string;
}
