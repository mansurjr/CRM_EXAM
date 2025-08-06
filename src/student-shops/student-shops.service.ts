import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateStudentShopDto } from "./dto/create-student-shop.dto";
import { UpdateStudentShopDto } from "./dto/update-student-shop.dto";
import { PurchaseStatus } from "@prisma/client";

@Injectable()
export class StudentShopPurchaseService {
  private readonly logger = new Logger(StudentShopPurchaseService.name);

  constructor(private prisma: PrismaService) {}

  async create(input: CreateStudentShopDto) {
    this.logger.log("Creating purchase...");
    await this.validateRelations(input.studentId, input.shopItemId);

    try {
      const created = await this.prisma.studentShopPurchase.create({
        data: input,
      });
      this.logger.log(`Purchase created with ID ${created.id}`);
      return created;
    } catch (err) {
      this.logger.error("Failed to create purchase", err.stack);
      throw new InternalServerErrorException("Could not create purchase");
    }
  }

  async findAll(filters?: {
    status?: PurchaseStatus;
    studentId?: number;
    shopItemId?: number;
  }) {
    try {
      return await this.prisma.studentShopPurchase.findMany({
        where: {
          ...(filters?.status && { status: filters.status as PurchaseStatus }),
          ...(filters?.studentId && { studentId: filters.studentId }),
          ...(filters?.shopItemId && { shopItemId: filters.shopItemId }),
        },
        include: { student: true, shopItem: true },
      });
    } catch (err) {
      this.logger.error("Failed to fetch purchases with filters", err.stack);
      throw new InternalServerErrorException("Could not fetch purchases");
    }
  }

  async findOne(id: number) {
    const purchase = await this.prisma.studentShopPurchase.findUnique({
      where: { id },
      include: { student: true, shopItem: true },
    });
    if (!purchase) throw new NotFoundException(`Purchase ${id} not found`);
    return purchase;
  }

  async update(id: number, input: UpdateStudentShopDto) {
    const existing = await this.prisma.studentShopPurchase.findUnique({
      where: { id },
    });
    if (!existing) throw new NotFoundException(`Purchase ${id} not found`);

    if (input.studentId || input.shopItemId) {
      await this.validateRelations(
        input.studentId ?? existing.studentId,
        input.shopItemId ?? existing.shopItemId
      );
    }

    try {
      return await this.prisma.studentShopPurchase.update({
        where: { id },
        data: input,
      });
    } catch (err) {
      this.logger.error(`Failed to update purchase ${id}`, err.stack);
      throw new InternalServerErrorException("Could not update purchase");
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.studentShopPurchase.delete({ where: { id } });
      return { success: true };
    } catch (err) {
      this.logger.error(`Failed to delete purchase ${id}`, err.stack);
      throw new InternalServerErrorException("Could not delete purchase");
    }
  }

  private async validateRelations(studentId: number, shopItemId: number) {
    const student = await this.prisma.student.findUnique({
      where: { id: studentId },
    });
    if (!student)
      throw new NotFoundException(`Student ID ${studentId} not found`);

    const item = await this.prisma.shopItem.findUnique({
      where: { id: shopItemId },
    });
    if (!item)
      throw new NotFoundException(`ShopItem ID ${shopItemId} not found`);
  }
}
