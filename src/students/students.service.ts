import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  Logger,
} from "@nestjs/common";
import { CreateStudentDto } from "./dto/create-student.dto";
import { UpdateStudentDto } from "./dto/update-student.dto";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class StudentService {
  private readonly logger = new Logger(StudentService.name);

  constructor(private prisma: PrismaService) {}

  async create(input: CreateStudentDto) {
    this.logger.log("Creating new student...");
    try {
      if (input.groupId) {
        const group = await this.prisma.group.findUnique({
          where: { id: input.groupId },
        });
        if (!group) {
          this.logger.warn(`Group ID ${input.groupId} not found`);
          throw new NotFoundException(`Group ID ${input.groupId} not found`);
        }
      }

      const created = await this.prisma.student.create({ data: input });
      this.logger.log(`Student created with ID ${created.id}`);
      return created;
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
      include: { group: true },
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
}
