import {
  Injectable,
  NotFoundException,
  Logger,
  InternalServerErrorException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateGroupTeacherDto } from "./dto/create-group-teacher.dto";

@Injectable()
export class GroupTeacherService {
  private readonly logger = new Logger(GroupTeacherService.name);

  constructor(private prisma: PrismaService) {}

  async create(dto: CreateGroupTeacherDto) {
    this.logger.log(
      `Assigning teacher ${dto.teacherId} to group ${dto.groupId}`
    );
    try {
      return await this.prisma.groupTeacher.create({ data: dto });
    } catch (err) {
      this.logger.error("Failed to create GroupTeacher relation", err.stack);
      throw new InternalServerErrorException(
        "Failed to assign teacher to group"
      );
    }
  }

  async findAll() {
    try {
      return await this.prisma.groupTeacher.findMany({
        include: { group: true, teacher: true },
      });
    } catch (err) {
      this.logger.error("Failed to fetch GroupTeacher records", err.stack);
      throw new InternalServerErrorException(
        "Could not retrieve group-teacher relations"
      );
    }
  }

  async delete(dto: CreateGroupTeacherDto) {
    try {
      await this.prisma.groupTeacher.delete({
        where: {
          groupId_teacherId: {
            groupId: dto.groupId,
            teacherId: dto.teacherId,
          },
        },
      });
      this.logger.log(
        `Removed teacher ${dto.teacherId} from group ${dto.groupId}`
      );
      return { success: true };
    } catch (err) {
      this.logger.error("Failed to delete GroupTeacher relation", err.stack);
      throw new InternalServerErrorException(
        "Failed to remove teacher from group"
      );
    }
  }
}
