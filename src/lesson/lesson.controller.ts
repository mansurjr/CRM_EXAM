import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
  Logger,
} from "@nestjs/common";
import { LessonsService } from "./lesson.service";
import { CreateLessonDto } from "./dto/create-lesson.dto";
import { UpdateLessonDto } from "./dto/update-lesson.dto";
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "../common/guards/auth.guard";
import { RolesGuard } from "../common/guards/role.guard";
import { Role, Roles } from "../common/decorators/roles.decorator";

@ApiBearerAuth()
@ApiTags("Lessons")
@Controller("lessons")
@UseGuards(JwtAuthGuard, RolesGuard)
export class LessonsController {
  private readonly logger = new Logger(LessonsController.name);

  constructor(private readonly service: LessonsService) {}

  @Post()
  @Roles(Role.TEACHER, Role.ADMIN, Role.ADMINISTRATION)
  @ApiOperation({ summary: "Create a lesson (only assigned TEACHER allowed)" })
  @ApiResponse({ status: 201, description: "Lesson created successfully" })
  @ApiResponse({
    status: 400,
    description: "Invalid teacher or group assignment",
  })
  @ApiResponse({ status: 500, description: "Server error" })
  create(@Body() dto: CreateLessonDto) {
    this.logger.log("Creating new lesson...");
    return this.service.create(dto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.ADMINISTRATION, Role.TEACHER)
  @ApiOperation({ summary: "Get all lessons" })
  @ApiResponse({ status: 200, description: "List of lessons" })
  findAll() {
    this.logger.log("Fetching all lessons...");
    return this.service.findAll();
  }

  @Get(":id")
  @Roles(Role.ADMIN, Role.ADMINISTRATION, Role.TEACHER)
  @ApiOperation({ summary: "Get a lesson by ID" })
  @ApiParam({ name: "id", type: "integer" })
  @ApiResponse({ status: 200, description: "Lesson found" })
  @ApiResponse({ status: 404, description: "Lesson not found" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    this.logger.log(`Fetching lesson ID: ${id}`);
    return this.service.findOne(id);
  }

  @Patch(":id")
  @Roles(Role.TEACHER, Role.ADMIN, Role.ADMINISTRATION)
  @ApiOperation({
    summary: "Update a lesson (valid TEACHER & group assignment required)",
  })
  @ApiParam({ name: "id", type: "integer" })
  @ApiResponse({ status: 200, description: "Lesson updated successfully" })
  @ApiResponse({ status: 404, description: "Lesson not found" })
  update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateLessonDto) {
    this.logger.log(`Updating lesson ID: ${id}`);
    return this.service.update(id, dto);
  }

  @Delete(":id")
  @Roles(Role.ADMIN, Role.ADMINISTRATION)
  @ApiOperation({ summary: "Delete a lesson by ID" })
  @ApiParam({ name: "id", type: "integer" })
  @ApiResponse({ status: 200, description: "Lesson deleted successfully" })
  @ApiResponse({ status: 404, description: "Lesson not found" })
  remove(@Param("id", ParseIntPipe) id: number) {
    this.logger.warn(`Deleting lesson ID: ${id}`);
    return this.service.remove(id);
  }
}
