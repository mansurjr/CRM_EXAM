import { ObjectType, Field, Int } from "@nestjs/graphql";
import { AttendanceStatus } from "@prisma/client";

@ObjectType()
export class Attendance {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  studentId: number;

  @Field(() => Int)
  lessonId: number;

  @Field(() => String)
  status: AttendanceStatus;

  @Field(() => Date)
  createdAt: Date;
}
