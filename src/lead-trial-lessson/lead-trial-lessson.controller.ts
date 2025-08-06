import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { LeadTrialLessonService } from "./lead-trial-lessson.service";
import { CreateLeadTrialLessonDto } from "./dto/create-lead-trial-lessson.dto";
import { UpdateLeadTrialLessonDto } from "./dto/update-lead-trial-lessson.dto";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
} from "@nestjs/swagger";

@ApiTags("Lead Trial Lessons")
@Controller("lead-trial-lessons")
export class LeadTrialLessonController {
  private readonly logger = new Logger(LeadTrialLessonController.name);

  constructor(private readonly service: LeadTrialLessonService) {}

  @Post()
  @ApiOperation({ summary: "Create lead trial lesson" })
  @ApiCreatedResponse({
    description: "LeadTrialLesson created successfully",
  })
  @ApiBadRequestResponse({
    description: "Validation failed or entity not found",
  })
  async create(@Body() dto: CreateLeadTrialLessonDto) {
    this.logger.verbose("Creating lead trial lesson");
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "Get all lead trial lessons" })
  @ApiResponse({
    status: 200,
    description: "List of lead trial lessons",
  })
  async findAll() {
    this.logger.verbose("Fetching all lead trial lessons");
    return this.service.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get lead trial lesson by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Found lead trial lesson" })
  @ApiNotFoundResponse({ description: "LeadTrialLesson not found" })
  async findOne(@Param("id", ParseIntPipe) id: number) {
    this.logger.verbose(`Fetching lead trial lesson ${id}`);
    return this.service.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update lead trial lesson" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({
    status: 200,
    description: "LeadTrialLesson updated successfully",
  })
  @ApiNotFoundResponse({
    description: "LeadTrialLesson or related record not found",
  })
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateLeadTrialLessonDto
  ) {
    this.logger.verbose(`Updating lead trial lesson ${id}`);
    return this.service.update(id, dto);
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: "Delete lead trial lesson" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({
    status: 204,
    description: "LeadTrialLesson deleted successfully",
  })
  @ApiNotFoundResponse({ description: "LeadTrialLesson not found" })
  async remove(@Param("id", ParseIntPipe) id: number) {
    this.logger.verbose(`Deleting lead trial lesson ${id}`);
    await this.service.remove(id);
  }
}
