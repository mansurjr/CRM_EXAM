import { ObjectType, Field, Int } from "@nestjs/graphql";
import { ApiProperty } from "@nestjs/swagger";

@ObjectType()
export class GroupTeacherEntity {
  @Field(() => Int)
  groupId: number;

  @Field(() => Int)
  teacherId: number;
}
