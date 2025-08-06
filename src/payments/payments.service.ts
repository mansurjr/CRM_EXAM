import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreatePaymentInput } from "./dto/create-payment.dto";
import { UpdatePaymentInput } from "./dto/update-payment.dto";

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(private prisma: PrismaService) {}

  private async ensureStudentExists(studentId: number) {
    const student = await this.prisma.student.findUnique({
      where: { id: studentId },
    });
    if (!student) {
      this.logger.warn(`Student with ID ${studentId} not found`);
      throw new NotFoundException(`Student with ID ${studentId} not found`);
    }
  }

  async create(input: CreatePaymentInput) {
    this.logger.log(`Creating payment for studentId=${input.studentId}`);
    try {
      await this.ensureStudentExists(input.studentId);
      return await this.prisma.payment.create({ data: input });
    } catch (err) {
      this.logger.error("Failed to create payment", err.stack);
      throw new InternalServerErrorException("Could not create payment");
    }
  }

  async findAll() {
    try {
      return await this.prisma.payment.findMany({ include: { student: true } });
    } catch (err) {
      this.logger.error("Failed to fetch payments", err.stack);
      throw new InternalServerErrorException("Could not get payments");
    }
  }

  async findOne(id: number) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
      include: { student: true },
    });
    if (!payment) {
      throw new NotFoundException(`Payment with ID ${id} not found`);
    }
    return payment;
  }

  async update(id: number, input: UpdatePaymentInput) {
    this.logger.log(`Updating payment ID=${id}`);
    try {
      if (input.studentId) {
        await this.ensureStudentExists(input.studentId);
      }

      return await this.prisma.payment.update({
        where: { id },
        data: input,
      });
    } catch (err) {
      this.logger.error(`Failed to update payment ${id}`, err.stack);
      if (err.code === "P2025") {
        throw new NotFoundException(`Payment ${id} not found`);
      }
      throw new InternalServerErrorException("Could not update payment");
    }
  }

  async remove(id: number) {
    this.logger.log(`Deleting payment ID=${id}`);
    try {
      await this.prisma.payment.delete({ where: { id } });
      return { success: true };
    } catch (err) {
      this.logger.error(`Failed to delete payment ${id}`, err.stack);
      if (err.code === "P2025") {
        throw new NotFoundException(`Payment ${id} not found`);
      }
      throw new InternalServerErrorException("Could not delete payment");
    }
  }
}
