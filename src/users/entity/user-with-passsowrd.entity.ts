import { ObjectType, Field } from "@nestjs/graphql";

@ObjectType()
export class CreateUser {
  @Field()
  id: number;

  @Field()
  fullName: string;

  @Field()
  phone: string;

  @Field()
  uniqueId: string;

  @Field({ nullable: true })
  password?: string;
}
