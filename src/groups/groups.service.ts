import {
  Injectable,
  Logger,
  NotFoundException,
  InternalServerErrorException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateGroupDto } from "./dto/create-group.dto";
import { UpdateGroupDto } from "./dto/update-group.dto";

@Injectable()
export class GroupsService {
  private readonly logger = new Logger(GroupsService.name);

  constructor(private prisma: PrismaService) {}

  async create(data: CreateGroupDto) {
    this.logger.log("Creating new group...");
    try {
      const course = await this.prisma.course.findUnique({
        where: { id: data.courseId },
      });

      if (!course) {
        throw new NotFoundException(
          `Course with ID ${data.courseId} not found`
        );
      }

      const group = await this.prisma.group.create({ data });
      this.logger.log(`Group created successfully with ID: ${group.id}`);
      return group;
    } catch (error) {
      this.logger.error("Failed to create group", error.stack);
      throw new InternalServerErrorException("Failed to create group");
    }
  }

  async findAll(params: {
    skip?: number;
    take?: number;
    isActive?: boolean;
    includeStudents?: boolean;
    includeTeachers?: boolean;
    includeLessons?: boolean;
    includeLeads?: boolean;
    search?: string;
  }) {
    const {
      skip = 0,
      take = 10,
      isActive,
      includeStudents,
      includeTeachers,
      includeLessons,
      includeLeads,
      search,
    } = params;

    this.logger.log("Fetching groups with filters...");

    try {
      const where: any = {};
      if (typeof isActive === "boolean") where.isActive = isActive;
      if (search) {
        where.OR = [{ name: { contains: search, mode: "insensitive" } }];
      }

      const groups = await this.prisma.group.findMany({
        skip,
        take,
        where,
        include: {
          students: !!includeStudents,
          teachers: !!includeTeachers,
          lessons: !!includeLessons,
          course: true,
        },
      });

      this.logger.log(`Fetched ${groups.length} groups`);
      return groups;
    } catch (error) {
      this.logger.error("Failed to fetch groups", error.stack);
      throw new InternalServerErrorException("Could not retrieve groups");
    }
  }

  async findOne(id: number) {
    this.logger.log(`Fetching group with ID: ${id}`);
    try {
      const group = await this.prisma.group.findUnique({
        where: { id },
        include: {
          students: true,
          teachers: true,
          lessons: true,
          course: true,
        },
      });

      if (!group) {
        this.logger.warn(`Group with ID ${id} not found`);
        throw new NotFoundException(`Group with ID ${id} not found`);
      }

      this.logger.log(`Group with ID ${id} fetched successfully`);
      return group;
    } catch (error) {
      this.logger.error(`Failed to fetch group with ID ${id}`, error.stack);
      throw error instanceof NotFoundException
        ? error
        : new InternalServerErrorException("Failed to fetch group");
    }
  }

  async update(id: number, data: UpdateGroupDto) {
    this.logger.log(`Updating group with ID: ${id}`);
    try {
      if (data.courseId) {
        const course = await this.prisma.course.findUnique({
          where: { id: data.courseId },
        });

        if (!course) {
          throw new NotFoundException(
            `Course with ID ${data.courseId} not found`
          );
        }
      }

      const updated = await this.prisma.group.update({
        where: { id },
        data,
      });
      this.logger.log(`Group with ID ${id} updated successfully`);
      return updated;
    } catch (error) {
      this.logger.error(`Failed to update group with ID ${id}`, error.stack);
      if (error.code === "P2025") {
        throw new NotFoundException(`Group with ID ${id} not found`);
      }
      throw new InternalServerErrorException("Failed to update group");
    }
  }

  async remove(id: number) {
    this.logger.log(`Deleting group with ID: ${id}`);
    try {
      await this.prisma.group.delete({ where: { id } });
      this.logger.log(`Group with ID ${id} deleted successfully`);
      return { success: true };
    } catch (error) {
      this.logger.error(`Failed to delete group with ID ${id}`, error.stack);
      if (error.code === "P2025") {
        throw new NotFoundException(`Group with ID ${id} not found`);
      }
      throw new InternalServerErrorException("Failed to delete group");
    }
  }
}
