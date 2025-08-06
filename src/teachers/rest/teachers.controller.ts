import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { TeacherService } from "./teachers.service";
import { CreateTeacherInput } from "../dto/create-teacher.dto";
import { UpdateTeacherInput } from "../dto/update-teacher.dto";
import { TeacherFilterInput } from "../dto/teacher-filter.dto";
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from "@nestjs/swagger";

@ApiTags("teachers")
@Controller("teachers")
export class TeacherController {
  constructor(private readonly teacherService: TeacherService) {}

  @Post()
  @ApiOperation({ summary: "Create a new teacher" })
  @ApiResponse({ status: 201, description: "Teacher created successfully" })
  create(@Body() createTeacherInput: CreateTeacherInput) {
    return this.teacherService.create(createTeacherInput);
  }

  @Get()
  @ApiOperation({
    summary: "Get all teachers with pagination, sorting, and filtering",
  })
  @ApiQuery({ name: "skip", type: Number, required: false })
  @ApiQuery({ name: "take", type: Number, required: false })
  @ApiQuery({ name: "fullName", type: String, required: false })
  @ApiQuery({ name: "isActive", type: Boolean, required: false })
  @ApiQuery({ name: "sortBy", type: String, required: false })
  @ApiQuery({
    name: "sortOrder",
    type: String,
    enum: ["asc", "desc"],
    required: false,
  })
  findAll(@Query() filter: TeacherFilterInput) {
    return this.teacherService.findAll(filter);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a teacher by ID" })
  @ApiResponse({ status: 200, description: "Teacher found" })
  @ApiResponse({ status: 404, description: "Teacher not found" })
  findOne(@Param("id") id: string) {
    return this.teacherService.findOne(+id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a teacher" })
  @ApiResponse({ status: 200, description: "Teacher updated successfully" })
  update(
    @Param("id") id: string,
    @Body() updateTeacherInput: UpdateTeacherInput
  ) {
    return this.teacherService.update(+id, updateTeacherInput);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a teacher" })
  @ApiResponse({ status: 204, description: "Teacher deleted successfully" })
  remove(@Param("id") id: string) {
    return this.teacherService.remove(+id);
  }
}
