import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  ParseIntPipe,
} from "@nestjs/common";
import { CourseService } from "./course.service";
import { CreateCourseDto } from "./dto/create-course.dto";
import { UpdateCourseDto } from "./dto/update-course.dto";
import { ApiTags, ApiResponse, ApiOperation } from "@nestjs/swagger";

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
  @ApiOperation({ summary: "Get all courses" })
  @ApiResponse({ status: 200, description: "List of courses" })
  findAll() {
    return this.courseService.findAll();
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