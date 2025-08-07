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

      const { teacherIds = [], ...groupData } = data;

      const group = await this.prisma.group.create({
        data: {
          ...groupData,
          startDate: new Date(data.startDate),
          endDate: new Date(data.endDate),
          teachers: {
            create: teacherIds.map((teacherId) => ({
              teacher: { connect: { id: teacherId } },
            })),
          },
        },
        include: {
          teachers: true,
        },
      });

      this.logger.log(`Group created with ID: ${group.id}`);
      return group;
    } catch (error) {
      this.logger.error("Failed to create group", error.stack);
      throw new InternalServerErrorException("Failed to create group");
    }
  }

  async findAll(params: {
    skip?: number;
    take?: number;
    isActive?: any;
    search?: string;
  }) {
    const { skip = 0, take = 10, isActive, search } = params;

    this.logger.log("Fetching groups (simplified)...");

    try {
      const where: any = {};

      if (isActive !== undefined) {
        where.isActive = isActive === "true" || isActive === true;
      }

      if (search) {
        where.OR = [{ name: { contains: search, mode: "insensitive" } }];
      }

      const groups = await this.prisma.group.findMany({
        skip: Number(skip),
        take: Number(take),
        where,
        orderBy: { createdAt: "desc" },
        include: {
          teachers: {
            select: { teacher: { select: { fullName: true, role: true } } },
          },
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
          teachers: { select: { teacher: {select : {fullName : true, role : true, phone : true, uniqueId : true, id : true}} } },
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

      const { teacherIds, ...updateData } = data;

      const updateObj: any = {
        ...updateData,
      };

      if (teacherIds) {
        await this.prisma.groupTeacher.deleteMany({ where: { groupId: id } });

        updateObj.teachers = {
          create: teacherIds.map((teacherId) => ({
            teacher: { connect: { id: teacherId } },
          })),
        };
      }

      const updated = await this.prisma.group.update({
        where: { id },
        data: updateObj,
        include: {
          teachers: true,
        },
      });

      this.logger.log(`Group with ID ${id} updated successfully`);
      return updated;
    } catch (error) {
      this.logger.error(`Failed to update group ${id}`, error.stack);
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
