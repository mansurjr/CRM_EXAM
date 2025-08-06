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
} from "@nestjs/common";
import { AttendanceService } from "./attendance.service";
import { CreateAttendanceDto } from "./dto/create-attendance.dto";
import { UpdateAttendanceDto } from "./dto/update-attendance.dto";
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from "@nestjs/swagger";

@ApiTags("Attendance")
@Controller("attendance")
export class AttendanceController {
  private readonly logger = new Logger(AttendanceController.name);

  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  @ApiOperation({ summary: "Create attendance for a student" })
  @ApiResponse({ status: 201, description: "Attendance created successfully" })
  create(@Body() dto: CreateAttendanceDto) {
    this.logger.log("Received create attendance request");
    return this.attendanceService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "Get all attendance records" })
  findAll() {
    return this.attendanceService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get one attendance by ID" })
  @ApiParam({ name: "id", type: Number })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.attendanceService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update attendance by ID" })
  @ApiParam({ name: "id", type: Number })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateAttendanceDto
  ) {
    return this.attendanceService.update(id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete attendance by ID" })
  @ApiParam({ name: "id", type: Number })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.attendanceService.remove(id);
  }
}
