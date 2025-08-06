import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
  BadRequestException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateExtraLessonDto } from "./dto/create-extra-lesson.dto";
import { UpdateExtraLessonDto } from "./dto/update-extra-lesson.dto";

@Injectable()
export class ExtraLessonsService {
  private readonly logger = new Logger(ExtraLessonsService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateExtraLessonDto) {
    this.logger.log("Creating extra lesson...");

    await this.validateStudentAndSupportTeacher(
      input.studentId,
      input.teacherId
    );

    try {
      const created = await this.prisma.extraLesson.create({
        data: input,
      });
      this.logger.log(`Extra lesson created with ID ${created.id}`);
      return created;
    } catch (err) {
      this.logger.error("Failed to create extra lesson", err.stack);
      throw new InternalServerErrorException("Could not create extra lesson");
    }
  }

  async findAll() {
    try {
      return await this.prisma.extraLesson.findMany({
        include: {
          student: true,
          teacher: true,
        },
      });
    } catch (err) {
      this.logger.error("Failed to fetch extra lessons", err.stack);
      throw new InternalServerErrorException("Could not fetch extra lessons");
    }
  }

  async findOne(id: number) {
    const lesson = await this.prisma.extraLesson.findUnique({
      where: { id },
      include: {
        student: true,
        teacher: true,
      },
    });

    if (!lesson) {
      this.logger.warn(`Extra lesson with ID ${id} not found`);
      throw new NotFoundException(`Extra lesson ${id} not found`);
    }

    return lesson;
  }

  async update(id: number, input: UpdateExtraLessonDto) {
    this.logger.log(`Updating extra lesson ID ${id}...`);

    const existing = await this.prisma.extraLesson.findUnique({
      where: { id },
    });
    if (!existing) {
      this.logger.warn(`Extra lesson with ID ${id} not found`);
      throw new NotFoundException(`Extra lesson ${id} not found`);
    }

    const studentId = input.studentId ?? existing.studentId;
    const teacherId = input.teacherId ?? existing.teacherId;

    await this.validateStudentAndSupportTeacher(studentId, teacherId);

    try {
      const updated = await this.prisma.extraLesson.update({
        where: { id },
        data: input,
      });
      this.logger.log(`Extra lesson ID ${id} updated successfully`);
      return updated;
    } catch (err) {
      this.logger.error(`Failed to update extra lesson ID ${id}`, err.stack);
      throw new InternalServerErrorException("Could not update extra lesson");
    }
  }

  async remove(id: number) {
    this.logger.log(`Deleting extra lesson ID ${id}`);
    try {
      await this.prisma.extraLesson.delete({ where: { id } });
      this.logger.log(`Extra lesson ID ${id} deleted successfully`);
      return { success: true };
    } catch (err) {
      this.logger.error(`Failed to delete extra lesson ID ${id}`, err.stack);
      throw new InternalServerErrorException("Could not delete extra lesson");
    }
  }

  private async validateStudentAndSupportTeacher(
    studentId: number,
    teacherId: number
  ) {
    const student = await this.prisma.student.findUnique({
      where: { id: studentId },
    });
    if (!student) {
      throw new NotFoundException(`Student with ID ${studentId} not found`);
    }

    const teacher = await this.prisma.teacher.findUnique({
      where: { id: teacherId },
    });
    if (!teacher) {
      throw new NotFoundException(`Teacher with ID ${teacherId} not found`);
    }

    if (teacher.role !== "SUPPORT_TEACHER") {
      throw new BadRequestException(
        `Teacher ID ${teacherId} must have role SUPPORT_TEACHER`
      );
    }
  }
}
