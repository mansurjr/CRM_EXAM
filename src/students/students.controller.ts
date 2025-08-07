import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Patch,
  Delete,
  ParseIntPipe,
} from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from "@nestjs/swagger";
import { StudentService } from "./students.service";
import { CreateStudentDto } from "./dto/create-student.dto";
import { UpdateStudentDto } from "./dto/update-student.dto";

@ApiTags("Students")
@Controller("students")
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Post()
  @ApiOperation({ summary: "Create a new student" })
  @ApiResponse({ status: 201, description: "Student created successfully" })
  @ApiResponse({ status: 400, description: "Bad request" })
  create(@Body() dto: CreateStudentDto) {
    return this.studentService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "Get all students" })
  @ApiResponse({ status: 200, description: "List of all students" })
  findAll() {
    return this.studentService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get student by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Student found" })
  @ApiResponse({ status: 404, description: "Student not found" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.studentService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update student by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Student updated successfully" })
  @ApiResponse({ status: 404, description: "Student not found" })
  update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateStudentDto) {
    return this.studentService.update(id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete student by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Student deleted successfully" })
  @ApiResponse({ status: 404, description: "Student not found" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.studentService.remove(id);
  }

  @Post(":studentId/purchase/:shopItemId")
  @ApiOperation({ summary: "Student purchases a shop item" })
  @ApiParam({ name: "studentId", type: Number })
  @ApiParam({ name: "shopItemId", type: Number })
  @ApiResponse({ status: 201, description: "Shop item purchased" })
  @ApiResponse({ status: 400, description: "Bad request or out of stock" })
  @ApiResponse({ status: 404, description: "Student or item not found" })
  purchaseItem(
    @Param("studentId", ParseIntPipe) studentId: number,
    @Param("shopItemId", ParseIntPipe) shopItemId: number
  ) {
    return this.studentService.purchaseShopItem(studentId, shopItemId);
  }
}
