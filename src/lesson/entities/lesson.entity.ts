import { ObjectType, Field, Int } from "@nestjs/graphql";
import { ApiProperty } from "@nestjs/swagger";

@ObjectType()
export class Lesson {
  @ApiProperty()
  @Field(() => Int)
  id: number;

  @ApiProperty()
  @Field()
  topic: string;

  @ApiProperty()
  @Field(() => Int)
  groupId: number;

  @ApiProperty()
  @Field(() => Int)
  teacherId: number;

  @ApiProperty()
  @Field()
  date: Date;

  @ApiProperty({ required: false })
  @Field({ nullable: true })
  notes?: string;

  @ApiProperty()
  @Field()
  createdAt: Date;

  @ApiProperty()
  @Field()
  updatedAt: Date;
}
