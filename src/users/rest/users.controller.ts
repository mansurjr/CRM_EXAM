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
  UseGuards,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
  ApiBearerAuth,
} from "@nestjs/swagger";
import { UsersService } from "./users.service";
import { CreateUserInput } from "../dto/create-user.dto";
import { UpdateUserInput } from "../dto/update-user.dto";
import { User } from "@prisma/client";
import { JwtAuthGuard } from "../../common/guards/auth.guard";
import { RolesGuard } from "../../common/guards/role.guard";
import { Role, Roles } from "../../common/decorators/roles.decorator";
import { UserResponseDto } from "../dto/userResponse";

@ApiTags("Users")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Roles(Role.SUPERADMIN, Role.ADMIN)
  @ApiOperation({ summary: "Create a new user" })
  @ApiResponse({
    status: 201,
    description: "User created successfully",
    type: UserResponseDto,
  })
  @ApiResponse({ status: 400, description: "Validation or duplication error" })
  async create(@Body() createUserInput: CreateUserInput): Promise<User> {
    return this.usersService.create(createUserInput);
  }

  @Get()
  @Roles(Role.SUPERADMIN, Role.ADMIN)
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
  @ApiQuery({ name: "search", required: false, type: String, example: "John" })
  @ApiResponse({
    status: 200,
    description: "List of users returned",
    schema: {
      type: "object",
      properties: {
        items: {
          type: "array",
          items: { $ref: "#/components/schemas/User" },
        },
        total: { type: "number", example: 20 },
      },
    },
  })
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
  @Roles(Role.SUPERADMIN, Role.ADMIN)
  @ApiOperation({ summary: "Get a single user by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({
    status: 200,
    description: "User found",
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: "User not found" })
  async findOne(@Param("id", ParseIntPipe) id: number): Promise<User> {
    return this.usersService.findOne(id);
  }

  @Patch(":id")
  @Roles(Role.SUPERADMIN)
  @ApiOperation({ summary: "Update a user by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({
    status: 200,
    description: "User updated successfully",
    type: UserResponseDto,
  })
  @ApiResponse({ status: 404, description: "User not found" })
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateUserInput: UpdateUserInput
  ): Promise<User> {
    return this.usersService.update(id, updateUserInput);
  }

  @Delete(":id")
  @Roles(Role.SUPERADMIN)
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
