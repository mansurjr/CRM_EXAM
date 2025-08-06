import { InputType, Field } from "@nestjs/graphql";

@InputType()
export class UserSearchInput {
  @Field(() => String, { nullable: true })
  fullName?: string;

  @Field(() => String, { nullable: true })
  uniqueId?: string;
}
