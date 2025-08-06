import { ObjectType, Field, Int } from "@nestjs/graphql";
import { TeacherRole } from "@prisma/client";

@ObjectType()
export class Teacher {
  @Field(() => Int)
  id: number;

  @Field()
  uniqueId: string;

  @Field()
  fullName: string;

  @Field()
  phone: string;

  @Field()
  password: string;

  @Field()
  isActive: boolean;

  @Field(() => TeacherRole)
  role: TeacherRole;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
