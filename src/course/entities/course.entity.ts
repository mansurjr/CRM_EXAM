import { ObjectType, Field, Int } from "@nestjs/graphql";
import { Group } from "src/groups/entities/group.entity";

@ObjectType("Course")
export class Course {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Int)
  price: number;

  @Field(() => Int)
  groupId: number;

  @Field(() => Group, { nullable: true })
  group?: Group;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
