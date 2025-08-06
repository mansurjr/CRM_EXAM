import { ObjectType, Field, Int } from "@nestjs/graphql";

@ObjectType()
export class ShopItem {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => Int)
  price: number;

  @Field()
  isActive: boolean;

  @Field()
  createdAt: Date;
}
