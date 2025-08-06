import { Resolver, Query, Mutation, Args, Int, ID } from "@nestjs/graphql";
import { Logger } from "@nestjs/common";
import { UsersService } from "../rest/users.service";
import { CreateUser } from "../entity/user-with-passsowrd.entity";
import { UsersList } from "../entity/users-list.entity";
import { CreateUserInput } from "../dto/create-user.dto";
import { UpdateUserInput } from "../dto/update-user.dto";
import { User } from "../entity/user.entity";
import { UserSearchInput } from "../dto/user-search.dto";
import { PrismaService } from "../../prisma/prisma.service";

@Resolver(() => User)
export class UsersResolver {
  private readonly logger = new Logger(UsersResolver.name);

  constructor(
    private readonly usersService: UsersService,
    private prisma: PrismaService
  ) {}

  @Mutation(() => CreateUser, { name: "createUser" })
  async createUser(@Args("createUserInput") input: CreateUserInput) {
    const user = await this.usersService.create(input);
    this.logger.log(`Created user with ID: ${user.uniqueId}`);
    return user;
  }

  @Query(() => UsersList, { name: "GetUsers" })
  async findAll(
    @Args("skip", { type: () => Int, defaultValue: 0 }) skip: number,
    @Args("take", { type: () => Int, defaultValue: 10 }) take: number,
    @Args("sortBy", { type: () => String, defaultValue: "createdAt" })
    sortBy: "id" | "fullName" | "phone" | "createdAt" | "updatedAt",
    @Args("sortOrder", { type: () => String, defaultValue: "desc" })
    sortOrder: "asc" | "desc",
    @Args("search", { type: () => UserSearchInput, nullable: true })
    search?: UserSearchInput
  ): Promise<UsersList> {
    const conditions = [];
    console.log("Search object:", search);

    console.log("Type of search:", typeof search);
    console.log(
      "Is instance of UserSearchInput:",
      search instanceof UserSearchInput
    );
    console.dir(search, { depth: null });

    if (search?.fullName?.trim()) {
      conditions.push({
        fullName: {
          contains: search.fullName.trim(),
          mode: "insensitive",
        },
      });
    }

    if (search?.uniqueId?.trim()) {
      conditions.push({
        uniqueId: {
          contains: search.uniqueId.trim(),
          mode: "insensitive",
        },
      });
    }

    const where = conditions.length > 0 ? { OR: conditions } : {};

    console.log("Where object:", where);

    const [items, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        skip,
        take,
        orderBy: { [sortBy]: sortOrder },
        where,
      }),
      this.prisma.user.count({ where }),
    ]);

    return { items, total };
  }

  @Query(() => User, { name: "GetUser", nullable: true })
  async findOne(@Args("id", { type: () => ID! }) id: number) {
    this.logger.log(`Fetching user with ID: ${id}`);
    return this.usersService.findOne(+id);
  }

  @Mutation(() => User, { name: "updateUser" })
  async updateUser(
    @Args("id", { type: () => ID! }) id: number,
    @Args("updateUserInput") input: UpdateUserInput
  ) {
    this.logger.log(`Updating user with ID: ${id}`);
    return this.usersService.update(+id, input);
  }

  @Mutation(() => Boolean, { name: "deleteUser" })
  async deleteUser(@Args("id", { type: () => ID! }) id: number) {
    this.logger.log(`Deleting user with ID: ${id}`);
    await this.usersService.remove(+id);
    this.logger.log(`Deleted user with ID: ${id}`);
    return true;
  }
}
