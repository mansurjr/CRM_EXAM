import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from "@nestjs/common";
import { LessonsService } from "./lesson.service";
import { CreateLessonDto } from "./dto/create-lesson.dto";
import { UpdateLessonDto } from "./dto/update-lesson.dto";
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";

@ApiTags("Lessons")
@Controller("lessons")
export class LessonsController {
  constructor(private readonly service: LessonsService) {}

  @Post()
  @ApiOperation({ summary: "Create a lesson (only TEACHER assigned to group)" })
  @ApiResponse({ status: 201, description: "Lesson created" })
  create(@Body() dto: CreateLessonDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "Get all lessons" })
  @ApiResponse({ status: 200, description: "List of lessons" })
  findAll() {
    return this.service.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a lesson by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Lesson found" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a lesson (valid teacher & group required)" })
  @ApiParam({ name: "id", type: Number })
  update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateLessonDto) {
    return this.service.update(id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a lesson by ID" })
  @ApiParam({ name: "id", type: Number })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
