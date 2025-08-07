import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Logger,
  UseGuards,
} from "@nestjs/common";
import { AttendanceService } from "./attendance.service";
import { CreateAttendanceDto } from "./dto/create-attendance.dto";
import { UpdateAttendanceDto } from "./dto/update-attendance.dto";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from "@nestjs/swagger";
import { Role, Roles } from "../common/decorators/roles.decorator";
import { RolesGuard } from "../common/guards/role.guard";
import { JwtAuthGuard } from "../common/guards/auth.guard";
import { UpdateAttendanceStatusDto } from "./dto/update-attendance-status.dto";

@ApiTags("Attendance")
@Controller("attendance")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.ADMINISTRATION, Role.SUPERADMIN)
export class AttendanceController {
  private readonly logger = new Logger(AttendanceController.name);

  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  @ApiOperation({ summary: "Create attendance for a student (Admin only)" })
  @ApiBody({ type: CreateAttendanceDto })
  @ApiResponse({ status: 201, description: "Attendance created successfully" })
  @ApiResponse({
    status: 400,
    description: "Invalid input or inactive student/group",
  })
  @ApiResponse({ status: 404, description: "Lesson not found" })
  @ApiResponse({ status: 500, description: "Internal server error" })
  create(@Body() dto: CreateAttendanceDto) {
    this.logger.log("Received create attendance request");
    return this.attendanceService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "Get all attendance records" })
  @ApiResponse({ status: 200, description: "List of attendance records" })
  findAll() {
    this.logger.log("Fetching all attendance records");
    return this.attendanceService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get one attendance by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Attendance record found" })
  @ApiResponse({ status: 404, description: "Attendance record not found" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    this.logger.log(`Fetching attendance record with id ${id}`);
    return this.attendanceService.findOne(id);
  }

  @Patch("update-status")
  @ApiOperation({
    summary: "Update attendance status by studentId and lessonId",
  })
  @ApiBody({ type: UpdateAttendanceStatusDto })
  @ApiResponse({
    status: 200,
    description: "Attendance status updated successfully",
  })
  @ApiResponse({ status: 404, description: "Attendance not found" })
  @ApiResponse({ status: 500, description: "Internal server error" })
  updateStatus(@Body() dto: UpdateAttendanceStatusDto) {
    this.logger.log(
      `Updating status for student ${dto.studentId} and lesson ${dto.lessonId}`
    );
    console.log(dto);
    return this.attendanceService.updateAttendanceStatus(dto);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update attendance by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiBody({ type: UpdateAttendanceDto })
  @ApiResponse({ status: 200, description: "Attendance updated successfully" })
  @ApiResponse({ status: 404, description: "Attendance record not found" })
  @ApiResponse({ status: 500, description: "Internal server error" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateAttendanceDto
  ) {
    this.logger.log(`Updating attendance record with id ${id}`);
    return this.attendanceService.update(id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete attendance by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Attendance deleted successfully" })
  @ApiResponse({ status: 404, description: "Attendance not found" })
  @ApiResponse({ status: 500, description: "Internal server error" })
  remove(@Param("id", ParseIntPipe) id: number) {
    this.logger.log(`Deleting attendance record with id ${id}`);
    return this.attendanceService.remove(id);
  }
}
