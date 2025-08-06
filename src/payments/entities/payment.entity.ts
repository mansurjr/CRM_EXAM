import { ObjectType, Field, Int } from "@nestjs/graphql";

@ObjectType()
export class Payment {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  studentId: number;

  @Field(() => Int)
  amount: number;

  @Field()
  paidAt: Date;

  @Field()
  type: string;
}