import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { UsersService } from "../rest/users.service";
import { UserWithPassword } from "../entity/user-with-passsowrd.entity";
import { UsersList } from "../entity/users-list.entity";
import { CreateUserInput } from "../dto/create-user.dto";
import { UpdateUserInput } from "../dto/update-user.dto";
import { User } from "../entity/user.entity";

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Mutation(() => UserWithPassword, { name: "createUser" })
  createUser(@Args("createUserInput") input: CreateUserInput) {
    return this.usersService.create(input);
  }

  @Query(() => UsersList, { name: "GetUsers" })
  findAll(
    @Args("skip", { type: () => Int, defaultValue: 0 }) skip: number,
    @Args("take", { type: () => Int, defaultValue: 10 }) take: number,
    @Args("sortBy", { type: () => String, defaultValue: "createdAt" })
    sortBy: "id" | "fullName" | "phone" | "createdAt" | "updatedAt",
    @Args("sortOrder", { type: () => String, defaultValue: "desc" })
    sortOrder: "asc" | "desc",
    @Args("search", { type: () => String, nullable: true }) search?: string
  ) {
    return this.usersService.findAll(skip, take, sortBy, sortOrder, search);
  }

  @Query(() => User, { name: "GetUser", nullable: true })
  findOne(@Args("id", { type: () => Int }) id: number) {
    return this.usersService.findOne(id);
  }

  @Mutation(() => User, { name: "updateUser" })
  updateUser(
    @Args("id", { type: () => Int }) id: number,
    @Args("updateUserInput") input: UpdateUserInput
  ) {
    return this.usersService.update(id, input);
  }

  @Mutation(() => Boolean, { name: "deleteUser" })
  async deleteUser(@Args("id", { type: () => Int }) id: number) {
    await this.usersService.remove(id);
    return true;
  }
}
