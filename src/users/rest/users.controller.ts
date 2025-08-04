import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
  DefaultValuePipe,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
} from "@nestjs/swagger";
import { UsersService } from "./users.service";
import { CreateUserInput } from "../dto/create-user.dto";
import { UpdateUserInput } from "../dto/update-user.dto";
import { User } from "@prisma/client";

@Controller("users")
@ApiTags("Users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @ApiOperation({ summary: "Create a new user" })
  @ApiResponse({ status: 201, description: "User created successfully" })
  @ApiResponse({ status: 400, description: "Validation or duplication error" })
  async create(
    @Body() createUserInput: CreateUserInput
  ): Promise<User & { plainPassword: string }> {
    return this.usersService.create(createUserInput);
  }

  @Get()
  @ApiOperation({
    summary: "Get all users with pagination, sorting, and search",
  })
  @ApiQuery({ name: "skip", required: false, type: Number, example: 0 })
  @ApiQuery({ name: "take", required: false, type: Number, example: 10 })
  @ApiQuery({
    name: "sortBy",
    required: false,
    enum: ["id", "uniqueId", "fullName", "phone", "createdAt", "updatedAt"],
    example: "createdAt",
  })
  @ApiQuery({
    name: "sortOrder",
    required: false,
    enum: ["asc", "desc"],
    example: "desc",
  })
  @ApiQuery({ name: "search", required: false, type: String })
  async findAll(
    @Query("skip", new DefaultValuePipe(0), ParseIntPipe) skip: number,
    @Query("take", new DefaultValuePipe(10), ParseIntPipe) take: number,
    @Query("sortBy", new DefaultValuePipe("createdAt")) sortBy: keyof User,
    @Query("sortOrder", new DefaultValuePipe("desc")) sortOrder: "asc" | "desc",
    @Query("search") search?: string
  ) {
    return this.usersService.findAll(skip, take, sortBy, sortOrder, search);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a single user by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "User found" })
  @ApiResponse({ status: 404, description: "User not found" })
  async findOne(@Param("id", ParseIntPipe) id: number): Promise<User> {
    return this.usersService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a user by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "User updated successfully" })
  @ApiResponse({ status: 404, description: "User not found" })
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateUserInput: UpdateUserInput
  ): Promise<User> {
    return this.usersService.update(id, updateUserInput);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a user by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "User deleted successfully" })
  @ApiResponse({ status: 404, description: "User not found" })
  async remove(
    @Param("id", ParseIntPipe) id: number
  ): Promise<{ success: true }> {
    await this.usersService.remove(id);
    return { success: true };
  }
}
