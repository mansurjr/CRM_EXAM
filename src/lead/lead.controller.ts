import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { LeadService } from "./lead.service";
import { CreateLeadDto } from "./dto/create-lead.dto";
import { UpdateLeadDto } from "./dto/update-lead.dto";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";

@ApiTags("Leads")
@Controller("leads")
export class LeadController {
  constructor(private readonly leadService: LeadService) {}

  @Post()
  @ApiOperation({ summary: "Create a new lead" })
  @ApiResponse({ status: 201, description: "Lead created" })
  create(@Body() dto: CreateLeadDto) {
    return this.leadService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "Get all leads" })
  findAll() {
    return this.leadService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a lead by ID" })
  findOne(@Param("id") id: string) {
    return this.leadService.findOne(+id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a lead by ID" })
  update(@Param("id") id: string, @Body() dto: UpdateLeadDto) {
    return this.leadService.update(+id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a lead by ID" })
  remove(@Param("id") id: string) {
    return this.leadService.remove(+id);
  }
}