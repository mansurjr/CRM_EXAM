import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  BadRequestException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateLessonDto } from "./dto/create-lesson.dto";
import { UpdateLessonDto } from "./dto/update-lesson.dto";

@Injectable()
export class LessonsService {
  private readonly logger = new Logger(LessonsService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateLessonDto) {
    this.logger.log(
      `Creating lesson for groupId=${input.groupId}, teacherId=${input.teacherId}`
    );

    await this.validateGroupAndTeacher(input.groupId, input.teacherId);

    try {
      const students = await this.prisma.student.findMany({
        where: {
          groupId: input.groupId,
          isActive: true,
        },
        select: { id: true },
      });

      if (!students.length) {
        this.logger.warn(`No students found for group ID ${input.groupId}`);
      }

      const lesson = await this.prisma.lesson.create({
        data: {
          topic: input.topic,
          groupId: input.groupId,
          teacherId: input.teacherId,
          date: input.date,
          notes: input.notes,
        },
      });

      if (students.length) {
        await this.prisma.attendance.createMany({
          data: students.map((student) => ({
            lessonId: lesson.id,
            studentId: student.id,
            status: null,
          })),
        });

        this.logger.log(`Created ${students.length} attendance records`);
      }

      this.logger.log(`Lesson created with ID ${lesson.id}`);
      return lesson;
    } catch (err) {
      this.logger.error("Failed to create lesson", err.stack);
      throw new InternalServerErrorException("Could not create lesson");
    }
  }

  async findAll() {
    try {
      this.logger.log("Fetching all lessons...");
      return await this.prisma.lesson.findMany({
        include: { group: true, teacher: true },
      });
    } catch (err) {
      this.logger.error("Failed to fetch lessons", err.stack);
      throw new InternalServerErrorException("Could not fetch lessons");
    }
  }

  async findOne(id: number) {
    this.logger.log(`Fetching lesson ID: ${id}`);

    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
      include: { group: true, teacher: true },
    });

    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }

    return lesson;
  }

  async update(id: number, input: UpdateLessonDto) {
    this.logger.log(`Updating lesson ID: ${id}`);

    const existing = await this.prisma.lesson.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }

    const groupId = input.groupId ?? existing.groupId;
    const teacherId = input.teacherId ?? existing.teacherId;

    await this.validateGroupAndTeacher(groupId, teacherId);

    try {
      const updated = await this.prisma.lesson.update({
        where: { id },
        data: input,
      });

      this.logger.log(`Lesson ID ${id} updated`);
      return updated;
    } catch (err) {
      this.logger.error(`Failed to update lesson ${id}`, err.stack);
      throw new InternalServerErrorException("Could not update lesson");
    }
  }

  async remove(id: number) {
    this.logger.warn(`Deleting lesson ID: ${id}`);

    try {
      await this.prisma.lesson.delete({ where: { id } });
      return { success: true };
    } catch (err) {
      this.logger.error(`Failed to delete lesson ${id}`, err.stack);
      throw new InternalServerErrorException("Could not delete lesson");
    }
  }

  private async validateGroupAndTeacher(groupId: number, teacherId: number) {
    this.logger.log(`Validating groupId=${groupId} and teacherId=${teacherId}`);

    const [group, teacher] = await Promise.all([
      this.prisma.group.findUnique({ where: { id: groupId } }),
      this.prisma.teacher.findUnique({ where: { id: teacherId } }),
    ]);

    if (!group) {
      throw new NotFoundException(`Group with ID ${groupId} not found`);
    }

    if (!teacher) {
      throw new NotFoundException(`Teacher with ID ${teacherId} not found`);
    }

    if (teacher.role !== "TEACHER") {
      throw new BadRequestException(
        `User with ID ${teacherId} does not have TEACHER role`
      );
    }

    const isAssigned = await this.prisma.groupTeacher.findUnique({
      where: {
        groupId_teacherId: {
          groupId,
          teacherId,
        },
      },
    });

    if (!isAssigned) {
      throw new BadRequestException(
        `Teacher with ID ${teacherId} is not assigned to Group ${groupId}`
      );
    }
  }
}
