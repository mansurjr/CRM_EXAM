import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  Query,
} from "@nestjs/common";
import { StudentShopPurchaseService } from "./student-shops.service";
import { CreateStudentShopDto } from "./dto/create-student-shop.dto";
import { UpdateStudentShopDto } from "./dto/update-student-shop.dto";
import {
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiQuery,
} from "@nestjs/swagger";
import { PurchaseStatus } from "@prisma/client";

@ApiTags("Student Shop Purchases")
@Controller("student-shop-purchases")
export class StudentShopPurchaseController {
  constructor(private readonly service: StudentShopPurchaseService) {}

  @Post()
  @ApiOperation({ summary: "Create a new purchase" })
  create(@Body() dto: CreateStudentShopDto) {
    return this.service.create(dto);
  }

  @ApiQuery({
    name: "status",
    required: false,
    enum: ["PENDING", "COMPLETED", "REJECTED"],
  })
  @ApiQuery({ name: "studentId", required: false, type: Number })
  @ApiQuery({ name: "shopItemId", required: false, type: Number })
  @ApiOperation({ summary: "Get all purchases (optionally filtered)" })
  @ApiResponse({ status: 200, description: "List of purchases returned" })
  @Get()
  findAll(
    @Query("status") status?: PurchaseStatus,
    @Query("studentId", ParseIntPipe) studentId?: number,
    @Query("shopItemId", ParseIntPipe) shopItemId?: number
  ) {
    return this.service.findAll({ status, studentId, shopItemId });
  }

  @Get(":id")
  @ApiOperation({ summary: "Get a purchase by ID" })
  @ApiParam({ name: "id", type: Number })
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Update a purchase by ID" })
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateStudentShopDto
  ) {
    return this.service.update(id, dto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Delete a purchase by ID" })
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
