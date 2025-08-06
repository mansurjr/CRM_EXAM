import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { GroupsService } from "./groups.service";
import { CreateGroupDto } from "./dto/create-group.dto";
import { UpdateGroupDto } from "./dto/update-group.dto";
import { Group } from "./entities/group.entity";
import { Logger, InternalServerErrorException } from "@nestjs/common";
import { GroupFilterInput } from "./dto/group-filter.input";

@Resolver(() => Group)
export class GroupsResolver {
  private readonly logger = new Logger(GroupsResolver.name);

  constructor(private readonly groupsService: GroupsService) {}

  @Mutation(() => Group)
  async createGroup(@Args("createGroupDto") createGroupDto: CreateGroupDto) {
    this.logger.log("Creating group via GraphQL...");
    try {
      return await this.groupsService.create(createGroupDto);
    } catch (error) {
      this.logger.error("Failed to create group", error.stack);
      throw new InternalServerErrorException("Could not create group");
    }
  }

  @Query(() => [Group], { name: "getAllGroups" })
  async findAll(
    @Args("filter", { type: () => GroupFilterInput, nullable: true })
    filter?: GroupFilterInput
  ) {
    this.logger.log("Fetching all groups via GraphQL with filter...");
    try {
      return await this.groupsService.findAll({
        skip: filter?.skip,
        take: filter?.take,
        search: filter?.search,
        isActive: filter?.isActive,
        includeStudents: filter?.includeStudents,
        includeTeachers: filter?.includeTeachers,
        includeLessons: filter?.includeLessons,
        includeLeads: filter?.includeLeads,
      });
    } catch (error) {
      this.logger.error("Failed to fetch groups", error.stack);
      throw new InternalServerErrorException("Could not fetch groups");
    }
  }

  @Query(() => Group, { name: "getGroup" })
  async findOne(@Args("id", { type: () => Int }) id: number) {
    this.logger.log(`Fetching group with ID ${id}`);
    try {
      return await this.groupsService.findOne(id);
    } catch (error) {
      this.logger.error(`Failed to fetch group with ID ${id}`, error.stack);
      throw error;
    }
  }

  @Mutation(() => Group)
  async updateGroup(
    @Args("id", { type: () => Int }) id: number,
    @Args("updateGroupDto") updateGroupDto: UpdateGroupDto
  ) {
    this.logger.log(`Updating group with ID ${id}`);
    try {
      return await this.groupsService.update(id, updateGroupDto);
    } catch (error) {
      this.logger.error(`Failed to update group with ID ${id}`, error.stack);
      throw error;
    }
  }

  @Mutation(() => Boolean)
  async removeGroup(@Args("id", { type: () => Int }) id: number) {
    this.logger.log(`Deleting group with ID ${id}`);
    try {
      await this.groupsService.remove(id);
      return true;
    } catch (error) {
      this.logger.error(`Failed to delete group with ID ${id}`, error.stack);
      throw error;
    }
  }
}
