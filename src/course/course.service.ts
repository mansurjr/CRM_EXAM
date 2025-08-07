import {
  BadRequestException,
  Injectable,
  NotFoundException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateCourseDto } from "./dto/create-course.dto";
import { UpdateCourseDto } from "./dto/update-course.dto";
import { CourseFilterDto } from "./dto/course-filter.dto";
import { Prisma } from "@prisma/client";

@Injectable()
export class CourseService {
  private readonly logger = new Logger(CourseService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(createCourseDto: CreateCourseDto) {
    try {
      const course = await this.prisma.course.create({
        data: createCourseDto,
      });
      this.logger.log(`Course created with ID: ${course.id}`);
      return course;
    } catch (error) {
      this.logger.error(`Create failed: ${error.message}`, error.stack);
      throw new BadRequestException("Failed to create course");
    }
  }

  async findAll(
    filter: CourseFilterDto
  ): Promise<{ courses: any[]; total: number }> {
    console.log(filter);
    const {
      skip = 0,
      take = 10,
      name,
      groupId,
      sortBy = "createdAt",
      sortOrder = "desc",
    } = filter;

    const where: Prisma.CourseWhereInput = {
      ...(name && {
        name: { contains: name, mode: Prisma.QueryMode.insensitive },
      }),
      ...(groupId && { groupId }),
    };

    const orderBy: Prisma.CourseOrderByWithRelationInput = {
      [sortBy]: sortOrder,
    };

    try {
      const [courses, total] = await this.prisma.$transaction([
        this.prisma.course.findMany({
          where,
          skip,
          take,
          orderBy,
          include: { Group: { select: { name: true, id: true } } },
        }),
        this.prisma.course.count({ where }),
      ]);

      this.logger.log(`Fetched ${courses.length} courses`);
      return { courses, total };
    } catch (error) {
      this.logger.error(`Find all failed: ${error.message}`, error.stack);
      throw new BadRequestException("Failed to fetch courses");
    }
  }

  async findOne(id: number) {
    const course = await this.prisma.course.findUnique({ where: { id } });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    return course;
  }

  async update(id: number, updateCourseDto: UpdateCourseDto) {
    try {
      const course = await this.prisma.course.update({
        where: { id },
        data: updateCourseDto,
      });
      this.logger.log(`Updated course with ID: ${id}`);
      return course;
    } catch (error) {
      this.logger.error(`Update failed: ${error.message}`, error.stack);
      throw new BadRequestException("Failed to update course");
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.course.delete({ where: { id } });
      this.logger.log(`Deleted course with ID: ${id}`);
      return { message: "Course deleted successfully" };
    } catch (error) {
      this.logger.error(`Delete failed: ${error.message}`, error.stack);
      throw new BadRequestException("Failed to delete course");
    }
  }
}
