// src/leads/leads.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
} from "@nestjs/common";
import { LeadsService } from "./lead.service";
import { CreateLeadDto } from "./dto/create-lead.dto";
import { UpdateLeadDto } from "./dto/update-lead.dto";
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from "@nestjs/swagger";

@ApiTags("Leads")
@Controller("leads")
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @ApiOperation({ summary: "Create a new lead" })
  @ApiResponse({ status: 201, description: "Lead created successfully" })
  @ApiResponse({ status: 400, description: "Validation failed" })
  create(@Body() dto: CreateLeadDto) {
    return this.leadsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "Get all leads" })
  @ApiResponse({ status: 200, description: "Leads list returned" })
  findAll() {
    return this.leadsService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a lead by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Lead returned" })
  @ApiResponse({ status: 404, description: "Lead not found" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.leadsService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a lead" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Lead updated" })
  @ApiResponse({ status: 404, description: "Lead not found" })
  update(@Param("id", ParseIntPipe) id: number, @Body() dto: UpdateLeadDto) {
    return this.leadsService.update(id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a lead" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Lead deleted" })
  @ApiResponse({ status: 404, description: "Lead not found" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.leadsService.remove(id);
  }
}
