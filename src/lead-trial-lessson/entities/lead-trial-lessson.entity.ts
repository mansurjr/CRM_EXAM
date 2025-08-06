import { ObjectType, Field, Int } from "@nestjs/graphql";
import { Lesson } from "../../lesson/entities/lesson.entity";

@ObjectType()
export class LeadTrialLesson {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  leadId: number;

  @Field(() => Int)
  lessonId: number;

  @Field({ nullable: true })
  comment?: string;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Lesson, { nullable: true })
  lesson?: Lesson;
}
