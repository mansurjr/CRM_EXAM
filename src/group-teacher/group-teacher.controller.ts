import { Controller, Post, Delete, Body, Get, HttpCode } from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { GroupTeacherService } from "./group-teacher.service";
import { CreateGroupTeacherDto } from "./dto/create-group-teacher.dto";

@ApiTags("GroupTeacher")
@Controller("group-teacher")
export class GroupTeacherController {
  constructor(private readonly service: GroupTeacherService) {}

  @Post()
  @ApiOperation({ summary: "Assign teacher to a group" })
  async create(@Body() dto: CreateGroupTeacherDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: "List all teacher-group relations" })
  async findAll() {
    return this.service.findAll();
  }

  @Delete()
  @HttpCode(200)
  @ApiOperation({ summary: "Remove teacher from a group" })
  async delete(@Body() dto: CreateGroupTeacherDto) {
    return this.service.delete(dto);
  }
}
