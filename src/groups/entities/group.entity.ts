import { ObjectType, Field, Int, GraphQLISODateTime } from "@nestjs/graphql";
import Json from "graphql-type-json";
import { Teacher } from "../../teachers/entities/teacher.entity";
import { Student } from "../../students/entities/student.entity";
import { Lesson } from "../../lesson/entities/lesson.entity";
import { Course } from "../../course/entities/course.entity";     

@ObjectType()
export class Group {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field()
  level: string;

  @Field(() => [Student], { nullable: true })
  students?: Student[];

  @Field(() => [Lesson], { nullable: true })
  lessons?: Lesson[];

  @Field(() => [Teacher], { nullable: true })
  teachers?: Teacher[];

  @Field(() => GraphQLISODateTime)
  startDate: Date;

  @Field(() => GraphQLISODateTime)
  endDate: Date;

  @Field(() => Json)
  schedule: any;

  @Field()
  isActive: boolean;

  @Field(() => Int)
  courseId: number;

  @Field(() => Course, { nullable: true })
  course?: Course;

  @Field(() => GraphQLISODateTime)
  createdAt: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt: Date;
}
