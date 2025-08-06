import { InputType, Field, Int } from "@nestjs/graphql";

@InputType()
export class GroupFilterInput {
  @Field(() => Int, {
    nullable: true,
    description: "Number of records to skip",
  })
  skip?: number;

  @Field(() => Int, {
    nullable: true,
    description: "Number of records to fetch",
  })
  take?: number;

  @Field(() => Boolean, {
    nullable: true,
    description: "Filter by active status",
  })
  isActive?: boolean;

  @Field({ nullable: true, description: "Search by group name or level" })
  search?: string;

  @Field(() => Boolean, {
    nullable: true,
    description: "Include related students",
  })
  includeStudents?: boolean;

  @Field(() => Boolean, {
    nullable: true,
    description: "Include related teachers",
  })
  includeTeachers?: boolean;

  @Field(() => Boolean, {
    nullable: true,
    description: "Include related lessons",
  })
  includeLessons?: boolean;

  @Field(() => Boolean, {
    nullable: true,
    description: "Include related leads",
  })
  includeLeads?: boolean;
}
