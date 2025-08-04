import { ObjectType, Field } from "@nestjs/graphql";
import { User } from "./user.entity";

@ObjectType()
export class UserWithPassword extends User {
  @Field()
  password: string;
}
