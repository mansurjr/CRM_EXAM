import { ObjectType, Field, Int } from "@nestjs/graphql";
import { User } from "./user.entity";

@ObjectType()
export class UsersList {
  @Field(() => [User])
  items: User[];

  @Field(() => Int)
  total: number;
}
