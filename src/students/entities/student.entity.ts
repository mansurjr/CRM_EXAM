import { ObjectType, Field, Int } from "@nestjs/graphql";
import { Group } from "../../groups/entities/group.entity";

@ObjectType()
export class Student {
  @Field(() => Int)
  id: number;

  @Field()
  fullName: string;

  @Field()
  phone: string;

  @Field()
  birthDate: Date;

  @Field()
  enrolledAt: Date;

  @Field(() => Int, { nullable: true })
  groupId?: number;

  @Field(() => Group, { nullable: true })
  group?: Group;

  @Field(() => Int)
  coins: number;

  @Field()
  isActive: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
