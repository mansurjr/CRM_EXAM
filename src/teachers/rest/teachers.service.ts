import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateTeacherInput } from "../dto/create-teacher.dto";
import { UpdateTeacherInput } from "../dto/update-teacher.dto";
import { TeacherFilterInput } from "../dto/teacher-filter.dto";
import { Prisma, Teacher } from "@prisma/client";
import { generateUniqueUserId } from "../../utils/generateId";
import * as crypto from "crypto";
import { BcryptService } from "../../bcrypt/bcrypt.service";
import { MailService } from "../../mail/mail.service";

@Injectable()
export class TeacherService {
  private readonly logger = new Logger(TeacherService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
    private readonly mailService: MailService
  ) {}

  async create(
    createTeacherInput: CreateTeacherInput
  ): Promise<Teacher & { password: string }> {
    this.logger.log(
      `Attempting to create teacher with phone: ${createTeacherInput.phone}`
    );

    try {
      const existing = await this.prisma.teacher.findFirst({
        where: {
          OR: [
            { phone: createTeacherInput.phone },
            { email: createTeacherInput.email || undefined },
          ],
        },
      });

      if (existing) {
        this.logger.warn(
          `Teacher already exists with phone/email: ${createTeacherInput.phone} / ${createTeacherInput.email}`
        );
        throw new BadRequestException(
          "Teacher with this phone or email already exists"
        );
      }

      const generatedPassword = crypto.randomBytes(4).toString("hex");
      const hashedPassword = await this.bcrypt.hashPassword(generatedPassword);
      const uniqueId = await generateUniqueUserId();

      const teacher = await this.prisma.teacher.create({
        data: {
          ...createTeacherInput,
          password: hashedPassword,
          uniqueId,
        },
      });

      this.logger.log(
        `Teacher created with ID: ${teacher.id}, uniqueId: ${teacher.uniqueId}`
      );

      // Send email if available
      if (teacher.email) {
        try {
          await this.mailService.sendCredentialsIfEmailExists({
            fullName: teacher.fullName,
            email: teacher.email,
            uniqueId: teacher.uniqueId,
            password: generatedPassword,
            role: "teacher",
          });

          this.logger.log(`Credentials sent to ${teacher.email}`);
        } catch (mailErr) {
          this.logger.error(
            `Failed to send email to ${teacher.email}`,
            mailErr.stack
          );
          // Don't throw — user is still created
        }
      }

      return { ...teacher };
    } catch (error) {
      this.logger.error(
        `Error creating teacher: ${error.message}`,
        error.stack
      );

      if (
        error instanceof BadRequestException ||
        error instanceof ConflictException
      ) {
        throw error;
      }

      throw new BadRequestException("Failed to create teacher");
    }
  }

  async findAll(filter: TeacherFilterInput): Promise<{
    teachers: Array<Omit<Teacher, "password" | "resetLink">>;
    total: number;
  }> {
    this.logger.log(
      `Fetching teachers with filters: ${JSON.stringify(filter)}`
    );
    const {
      skip = 0,
      take = 10,
      fullName,
      isActive,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = filter;

    const where = {
      ...(fullName && {
        fullName: { contains: fullName, mode: Prisma.QueryMode.insensitive },
      }),
      ...(isActive !== undefined && { isActive }),
    };

    const orderBy = { [sortBy]: sortOrder };

    try {
      const [teachers, total] = await this.prisma.$transaction([
        this.prisma.teacher.findMany({
          where,
          skip,
          take,
          orderBy,
          select: {
            id: true,
            phone: true,
            uniqueId: true,
            fullName: true,
            role: true,
            isActive: true,
            createdAt: true,
            email: true,
            updatedAt: true,
            groups: {
              select: {
                group: {
                  select: {
                    name: true,
                    course: {
                      select: {
                        name: true,
                      },
                    },
                  },
                },
              },
            },
          },
        }),
        this.prisma.teacher.count({ where }),
      ]);
      this.logger.log(`Found ${teachers.length} teachers, total: ${total}`);
      return { teachers, total };
    } catch (error) {
      this.logger.error(
        `Error fetching teachers: ${error.message}`,
        error.stack
      );
      throw new BadRequestException("Failed to fetch teachers");
    }
  }

  async findOne(id: number): Promise<Teacher> {
    this.logger.log(`Fetching teacher with ID: ${id}`);
    try {
      const teacher = await this.prisma.teacher.findUnique({ where: { id } });
      if (!teacher) {
        this.logger.warn(`Teacher not found with ID: ${id}`);
        throw new NotFoundException("Teacher not found");
      }
      return teacher;
    } catch (error) {
      this.logger.error(
        `Error fetching teacher ID ${id}: ${error.message}`,
        error.stack
      );
      throw error;
    }
  }

  async update(
    id: number,
    updateTeacherInput: UpdateTeacherInput
  ): Promise<Teacher> {
    this.logger.log(`Updating teacher with ID: ${id}`);
    try {
      const existing = await this.prisma.teacher.findUnique({ where: { id } });
      if (!existing) {
        this.logger.warn(`Cannot update, teacher not found with ID: ${id}`);
        throw new NotFoundException("Teacher not found");
      }

      const updated = await this.prisma.teacher.update({
        where: { id },
        data: updateTeacherInput,
      });
      this.logger.log(`Teacher updated with ID: ${id}`);
      return updated;
    } catch (error) {
      this.logger.error(
        `Error updating teacher ID ${id}: ${error.message}`,
        error.stack
      );
      throw new BadRequestException("Failed to update teacher");
    }
  }

  async remove(id: number): Promise<void> {
    this.logger.log(`Attempting to delete teacher with ID: ${id}`);
    try {
      const existing = await this.prisma.teacher.findUnique({ where: { id } });
      if (!existing) {
        this.logger.warn(`Cannot delete, teacher not found with ID: ${id}`);
        throw new NotFoundException("Teacher not found");
      }

      await this.prisma.teacher.delete({ where: { id } });
      this.logger.log(`Teacher deleted with ID: ${id}`);
    } catch (error) {
      this.logger.error(
        `Error deleting teacher ID ${id}: ${error.message}`,
        error.stack
      );
      throw new BadRequestException("Failed to delete teacher");
    }
  }
}
