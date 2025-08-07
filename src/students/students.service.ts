import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  Logger,
  BadRequestException,
} from "@nestjs/common";
import { CreateStudentDto } from "./dto/create-student.dto";
import { UpdateStudentDto } from "./dto/update-student.dto";
import { PrismaService } from "../prisma/prisma.service";
import { generateUniqueUserId } from "../utils/generateId";
import * as crypto from "crypto";
import { BcryptService } from "../bcrypt/bcrypt.service";
import { MailService } from "../mail/mail.service";

@Injectable()
export class StudentService {
  private readonly logger = new Logger(StudentService.name);

  constructor(
    private prisma: PrismaService,
    private bcrypt: BcryptService,
    private mailService: MailService
  ) {}
  async create(input: CreateStudentDto) {
    this.logger.log("Creating new student...");
    try {
      // Validate group if groupId is given
      if (input.groupId) {
        const group = await this.prisma.group.findUnique({
          where: { id: input.groupId },
        });
        if (!group) {
          this.logger.warn(`Group ID ${input.groupId} not found`);
          throw new NotFoundException(`Group ID ${input.groupId} not found`);
        }
      }

      const generatedPassword = crypto.randomBytes(4).toString("hex");
      const hashedPassword = await this.bcrypt.hashPassword(generatedPassword);
      const uniqueId = await generateUniqueUserId();

      const created = await this.prisma.student.create({
        data: {
          fullName: input.fullName,
          phone: input.phone,
          email: input.email || null,
          group: input.groupId ? { connect: { id: input.groupId } } : undefined,
          password: hashedPassword,
          uniqueId,
        },
      });

      this.logger.log(`Student created with ID ${created.id}`);

      const result = await this.mailService.sendCredentialsIfEmailExists({
        fullName: created.fullName,
        email: created.email,
        uniqueId,
        password: generatedPassword,
        role: "student",
      });

      this.logger.log(
        created.email
          ? `Credentials sent to ${created.email}`
          : "No email provided; credentials returned to admin"
      );

      return {
        id: created.id,
        fullName: created.fullName,
        uniqueId: result.uniqueId,
        emailSent: !!created.email,
      };
    } catch (err) {
      this.logger.error("Failed to create student", err.stack);
      throw new InternalServerErrorException("Could not create student");
    }
  }

  async findAll() {
    this.logger.log("Fetching all students...");
    try {
      return this.prisma.student.findMany({
        include: { group: { select: { name: true } } },
      });
    } catch (err) {
      this.logger.error("Failed to fetch students", err.stack);
      throw new InternalServerErrorException("Could not fetch students");
    }
  }

  async findOne(id: number) {
    this.logger.log(`Fetching student with ID ${id}`);
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: { group: { select: { id: true, name: true } } },
    });
    if (!student) {
      this.logger.warn(`Student with ID ${id} not found`);
      throw new NotFoundException(`Student ${id} not found`);
    }
    return student;
  }

  async update(id: number, input: UpdateStudentDto) {
    this.logger.log(`Updating student with ID ${id}`);
    const existing = await this.prisma.student.findUnique({ where: { id } });
    if (!existing) {
      this.logger.warn(`Student with ID ${id} not found`);
      throw new NotFoundException(`Student ${id} not found`);
    }

    if (input.groupId) {
      const group = await this.prisma.group.findUnique({
        where: { id: input.groupId },
      });
      if (!group) {
        this.logger.warn(`Group ID ${input.groupId} not found`);
        throw new NotFoundException(`Group ID ${input.groupId} not found`);
      }
    }

    try {
      const updated = await this.prisma.student.update({
        where: { id },
        data: input,
      });
      this.logger.log(`Student ID ${id} updated successfully`);
      return updated;
    } catch (err) {
      this.logger.error(`Failed to update student ID ${id}`, err.stack);
      throw new InternalServerErrorException("Could not update student");
    }
  }

  async remove(id: number) {
    this.logger.log(`Deleting student with ID ${id}`);
    try {
      await this.prisma.student.delete({ where: { id } });
      this.logger.log(`Student ID ${id} deleted successfully`);
      return { success: true };
    } catch (err) {
      this.logger.error(`Failed to delete student ${id}`, err.stack);
      throw new InternalServerErrorException("Could not delete student");
    }
  }
  async purchaseShopItem(studentId: number, shopItemId: number) {
    this.logger.log(
      `Student ${studentId} attempts to purchase shop item ${shopItemId}`
    );

    return this.prisma
      .$transaction(async (tx) => {
        const item = await tx.shopItem.findUnique({
          where: { id: shopItemId },
        });
        if (!item) {
          this.logger.warn(`ShopItem ID ${shopItemId} not found`);
          throw new NotFoundException(`Shop item ${shopItemId} not found`);
        }
        if (item.stock <= 0) {
          this.logger.warn(`ShopItem ID ${shopItemId} is out of stock`);
          throw new BadRequestException(
            `Shop item ${shopItemId} is out of stock`
          );
        }

        await tx.shopItem.update({
          where: { id: shopItemId },
          data: {
            stock: { decrement: 1 },
          },
        });

        const purchase = await tx.studentShopPurchase.create({
          data: {
            studentId,
            shopItemId,
            status: "PENDING",
            purchasedAt: new Date(),
          },
        });

        this.logger.log(
          `Student ${studentId} successfully purchased shop item ${shopItemId}`
        );
        return purchase;
      })
      .catch((err) => {
        this.logger.error("Purchase transaction failed", err.stack);
        throw new InternalServerErrorException(
          "Failed to complete purchase transaction"
        );
      });
  }
}