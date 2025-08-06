// src/extra-lessons/extra-lessons.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from "@nestjs/common";
import { ExtraLessonsService } from "./extra-lessons.service";
import { CreateExtraLessonDto } from "./dto/create-extra-lesson.dto";
import { UpdateExtraLessonDto } from "./dto/update-extra-lesson.dto";
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from "@nestjs/swagger";

@ApiTags("Extra Lessons")
@Controller("extra-lessons")
export class ExtraLessonsController {
  constructor(private readonly service: ExtraLessonsService) {}

  @Post()
  @ApiOperation({ summary: "Create extra lesson" })
  @ApiResponse({ status: 201, description: "Created successfully" })
  @ApiResponse({ status: 500, description: "Internal Server Error" })
  create(@Body() input: CreateExtraLessonDto) {
    return this.service.create(input);
  }

  @Get()
  @ApiOperation({ summary: "Get all extra lessons" })
  @ApiResponse({ status: 200, description: "List of lessons returned" })
  findAll() {
    return this.service.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get extra lesson by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Lesson found" })
  @ApiResponse({ status: 404, description: "Not found" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update extra lesson by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Lesson updated" })
  @ApiResponse({ status: 404, description: "Not found" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() input: UpdateExtraLessonDto
  ) {
    return this.service.update(id, input);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete extra lesson by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Deleted successfully" })
  @ApiResponse({ status: 404, description: "Not found" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
