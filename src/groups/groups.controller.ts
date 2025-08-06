import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from "@nestjs/swagger";
import { GroupsService } from "./groups.service";
import { CreateGroupDto } from "./dto/create-group.dto";
import { UpdateGroupDto } from "./dto/update-group.dto";

@ApiTags("Groups")
@Controller("groups")
export class GroupsController {
  constructor(private readonly groupsService: GroupsService) {}

  @Post()
  @ApiOperation({ summary: "Create a new group" })
  @ApiResponse({ status: 201, description: "Group created successfully" })
  @ApiResponse({ status: 400, description: "Bad request" })
  create(@Body() createGroupDto: CreateGroupDto) {
    return this.groupsService.create(createGroupDto);
  }

  @Get()
  @ApiOperation({ summary: "Get all groups with optional filters" })
  @ApiQuery({ name: "skip", required: false, type: Number, example: 0 })
  @ApiQuery({ name: "take", required: false, type: Number, example: 10 })
  @ApiQuery({ name: "isActive", required: false, type: Boolean })
  @ApiQuery({ name: "search", required: false, type: String })
  @ApiQuery({ name: "includeStudents", required: false, type: Boolean })
  @ApiQuery({ name: "includeTeachers", required: false, type: Boolean })
  @ApiQuery({ name: "includeLessons", required: false, type: Boolean })
  @ApiQuery({ name: "includeLeads", required: false, type: Boolean })
  @ApiResponse({ status: 200, description: "List of groups returned" })
  findAll(
    @Query("skip") skip?: string,
    @Query("take") take?: string,
    @Query("isActive") isActive?: string,
    @Query("search") search?: string,
    @Query("includeStudents") includeStudents?: string,
    @Query("includeTeachers") includeTeachers?: string,
    @Query("includeLessons") includeLessons?: string,
    @Query("includeLeads") includeLeads?: string
  ) {
    return this.groupsService.findAll({
      skip: Number(skip) || 0,
      take: Number(take) || 10,
      isActive: isActive === "true",
      search,
      includeStudents: includeStudents === "true",
      includeTeachers: includeTeachers === "true",
      includeLessons: includeLessons === "true",
      includeLeads: includeLeads === "true",
    });
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a group by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Group found" })
  @ApiResponse({ status: 404, description: "Group not found" })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.groupsService.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a group by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Group updated successfully" })
  @ApiResponse({ status: 404, description: "Group not found" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateGroupDto: UpdateGroupDto
  ) {
    return this.groupsService.update(id, updateGroupDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a group by ID" })
  @ApiParam({ name: "id", type: Number })
  @ApiResponse({ status: 200, description: "Group deleted successfully" })
  @ApiResponse({ status: 404, description: "Group not found" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.groupsService.remove(id);
  }
}
