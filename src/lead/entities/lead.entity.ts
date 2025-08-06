import { ObjectType, Field, Int } from "@nestjs/graphql";
import { LeadTrialLesson } from "../../lead-trial-lessson/entities/lead-trial-lessson.entity";

@ObjectType()
export class Lead {
  @Field(() => Int)
  id: number;

  @Field()
  fullName: string;

  @Field()
  phone: string;

  @Field()
  source: string;

  @Field()
  status: string;

  @Field({ nullable: true })
  comment?: string;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;

  @Field(() => [LeadTrialLesson], { nullable: true })
  LeadTrialLesson?: LeadTrialLesson[];
}
