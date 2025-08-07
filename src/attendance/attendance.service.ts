import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateAttendanceDto } from "./dto/create-attendance.dto";
import { UpdateAttendanceDto } from "./dto/update-attendance.dto";
import { AttendanceStatus } from "@prisma/client";
import { UpdateAttendanceStatusDto } from "./dto/update-attendance-status.dto";

@Injectable()
export class AttendanceService {
  private readonly logger = new Logger(AttendanceService.name);

  constructor(private prisma: PrismaService) {}

  async create(input: CreateAttendanceDto) {
    const { studentId, lessonId, status } = input;

    const student = await this.prisma.student.findUnique({
      where: { id: studentId },
    });

    if (!student || !student.isActive) {
      this.logger.warn(`Student ${studentId} is not found or not active`);
      throw new BadRequestException(
        `Student ${studentId} is invalid or inactive`
      );
    }

    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { group: true },
    });

    if (!lesson) {
      this.logger.warn(`Lesson ${lessonId} not found`);
      throw new NotFoundException(`Lesson ${lessonId} not found`);
    }

    const group = lesson.group;

    if (!group || !group.isActive) {
      this.logger.warn(`Group ${group?.id} is not found or not active`);
      throw new BadRequestException(`Group is invalid or inactive`);
    }

    if (student.groupId !== group.id) {
      this.logger.warn(
        `Student ${studentId} does not belong to group ${group.id}`
      );
      throw new BadRequestException(
        `Student not assigned to this lesson's group`
      );
    }

    try {
      const attendance = await this.prisma.attendance.create({
        data: { studentId, lessonId, status },
      });
      this.logger.log(`Attendance created: ${attendance.id}`);
      return attendance;
    } catch (err) {
      this.logger.error("Failed to create attendance", err.message, err.stack);
      throw new InternalServerErrorException("Could not create attendance");
    }
  }

  async findAll() {
    this.logger.log("Retrieving all attendance records");
    return this.prisma.attendance.findMany({
      include: {
        student: true,
        lesson: true,
      },
    });
  }

  async findOne(id: number) {
    const record = await this.prisma.attendance.findUnique({
      where: { id },
      include: { student: true, lesson: true },
    });
    if (!record) {
      this.logger.warn(`Attendance ${id} not found`);
      throw new NotFoundException(`Attendance ${id} not found`);
    }
    return record;
  }

  async update(id: number, input: UpdateAttendanceDto) {
    const existing = await this.prisma.attendance.findUnique({ where: { id } });
    if (!existing) {
      this.logger.warn(`Attendance ${id} not found`);
      throw new NotFoundException(`Attendance ${id} not found`);
    }

    try {
      const updated = await this.prisma.attendance.update({
        where: { id },
        data: input,
      });
      this.logger.log(`Attendance ${id} updated`);
      return updated;
    } catch (err) {
      this.logger.error(
        `Failed to update attendance ${id}`,
        err.message,
        err.stack
      );
      throw new InternalServerErrorException("Could not update attendance");
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.attendance.delete({ where: { id } });
      this.logger.log(`Attendance ${id} deleted`);
      return { success: true };
    } catch (err) {
      if (err.code === "P2025") {
        this.logger.warn(`Attendance ${id} not found`);
        throw new NotFoundException(`Attendance ${id} not found`);
      }
      this.logger.error(
        `Failed to delete attendance ${id}`,
        err.message,
        err.stack
      );
      throw new InternalServerErrorException("Could not delete attendance");
    }
  }
  async updateAttendanceStatus(data: UpdateAttendanceStatusDto) {
    const { studentId, lessonId, status } = data;
    const attendance = await this.prisma.attendance.findFirst({
      where: { studentId, lessonId },
    });

    if (!attendance) {
      this.logger.warn(
        `Attendance not found for student ${studentId} and lesson ${lessonId}`
      );
      throw new NotFoundException(
        `Attendance record not found for student and lesson`
      );
    }   
    let coin: number;
    switch (status) {
      case AttendanceStatus.PRESENT:
        coin = 2;
        break;
      default:
        coin = 1;
    }

    try {
      const updated = await this.prisma.attendance.update({
        where: { id: attendance.id },
        data: { status },
      });
      await this.prisma.student.update({
        where: { id: studentId },
        data: { coins: { increment: coin } },
      });

      this.logger.log(
        `Updated attendance for student ${studentId} in lesson ${lessonId}`
      );

      return updated;
    } catch (err) {
      this.logger.error(
        `Failed to update attendance for student ${studentId} and lesson ${lessonId}`,
        err.message,
        err.stack
      );
      throw new InternalServerErrorException("Could not update attendance");
    }
  }
}
