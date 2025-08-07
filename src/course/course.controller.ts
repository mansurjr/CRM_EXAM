import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  ParseIntPipe,
  Query,
} from "@nestjs/common";
import { CourseService } from "./course.service";
import { CreateCourseDto } from "./dto/create-course.dto";
import { UpdateCourseDto } from "./dto/update-course.dto";
import { CourseFilterDto } from "./dto/course-filter.dto";
import { ApiTags, ApiResponse, ApiOperation, ApiQuery } from "@nestjs/swagger";

@ApiTags("Courses")
@Controller("courses")
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Post()
  @ApiOperation({ summary: "Create a course" })
  @ApiResponse({ status: 201, description: "Course created successfully" })
  create(@Body() createCourseDto: CreateCourseDto) {
    return this.courseService.create(createCourseDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all courses with filters" })
  @ApiResponse({ status: 200, description: "List of courses" })
  @ApiQuery({ name: "skip", required: false, type: Number })
  @ApiQuery({ name: "take", required: false, type: Number })
  @ApiQuery({ name: "name", required: false, type: String })
  @ApiQuery({ name: "groupId", required: false, type: Number })
  @ApiQuery({ name: "sortBy", required: false, type: String })
  @ApiQuery({ name: "sortOrder", required: false, enum: ["asc", "desc"] })
  @ApiQuery({ name: "getCourseGroups", required: false, type: Boolean })
  findAll(@Query() filter: CourseFilterDto) {
    return this.courseService.findAll(filter);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get course by ID" })
  @ApiResponse({ status: 200, description: "Course found" })
  @ApiResponse({ status: 404, description: "Course not found" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.courseService.findOne(id);
  }

  @Put(":id")
  @ApiOperation({ summary: "Update course by ID" })
  @ApiResponse({ status: 200, description: "Course updated" })
  @ApiResponse({ status: 404, description: "Course not found" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateCourseDto: UpdateCourseDto
  ) {
    return this.courseService.update(id, updateCourseDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete course by ID" })
  @ApiResponse({ status: 200, description: "Course deleted" })
  @ApiResponse({ status: 404, description: "Course not found" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.courseService.remove(id);
  }
}
