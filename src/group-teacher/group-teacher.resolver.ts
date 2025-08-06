import { Resolver, Mutation, Args, Query } from "@nestjs/graphql";
import { GroupTeacherService } from "./group-teacher.service";
import { CreateGroupTeacherDto } from "./dto/create-group-teacher.dto";
import { ObjectType, Field, Int } from "@nestjs/graphql";

@ObjectType()
class GroupTeacherResponse {
  @Field(() => Int)
  groupId: number;

  @Field(() => Int)
  teacherId: number;
}

@Resolver(() => GroupTeacherResponse)
export class GroupTeacherResolver {
  constructor(private readonly service: GroupTeacherService) {}

  @Mutation(() => GroupTeacherResponse)
  async assignTeacherToGroup(
    @Args("input") input: CreateGroupTeacherDto
  ): Promise<GroupTeacherResponse> {
    return this.service.create(input);
  }

  @Mutation(() => Boolean)
  async removeTeacherFromGroup(
    @Args("input") input: CreateGroupTeacherDto
  ): Promise<boolean> {
    await this.service.delete(input);
    return true;
  }

  @Query(() => [GroupTeacherResponse])
  async allGroupTeacherRelations(): Promise<GroupTeacherResponse[]> {
    return this.service.findAll();
  }
}
