import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateCourseDto } from "./dto/create-course.dto";
import { UpdateCourseDto } from "./dto/update-course.dto";

@Injectable()
export class CourseService {
  private readonly logger = new Logger(CourseService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCourseDto) {
    const group = await this.prisma.group.findUnique({
      where: { id: dto.groupId, isActive: true },
    });

    if (!group) {
      this.logger.warn(`Group not found: ID ${dto.groupId}`);
      throw new BadRequestException("Group does not exist or is inactive");
    }

    const course = await this.prisma.course.create({ data: dto });
    this.logger.log(`Created course: ${course.name} (ID: ${course.id})`);
    return course;
  }

  async findAll() {
    const courses = await this.prisma.course.findMany({
      include: { Group: true },
    });
    this.logger.log(`Fetched ${courses.length} courses`);
    return courses;
  }

  async findOne(id: number) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: { Group: true },
    });

    if (!course) {
      this.logger.warn(`Course not found: ID ${id}`);
      throw new NotFoundException("Course not found");
    }

    return course;
  }

  async update(id: number, dto: UpdateCourseDto) {
    const existing = await this.prisma.course.findUnique({ where: { id } });

    if (!existing) {
      this.logger.warn(`Attempted update on non-existing course ID: ${id}`);
      throw new NotFoundException("Course not found");
    }

    if (dto.groupId) {
      const group = await this.prisma.group.findUnique({
        where: { id: dto.groupId, isActive: true },
      });
      if (!group) {
        throw new BadRequestException(
          "Target group does not exist or is inactive"
        );
      }
    }

    const updated = await this.prisma.course.update({
      where: { id },
      data: dto,
    });

    this.logger.log(`Updated course ID: ${id}`);
    return updated;
  }

  async remove(id: number) {
    const existing = await this.prisma.course.findUnique({ where: { id } });

    if (!existing) {
      this.logger.warn(`Attempted deletion on non-existing course ID: ${id}`);
      throw new NotFoundException("Course not found");
    }

    await this.prisma.course.delete({ where: { id } });
    this.logger.log(`Deleted course ID: ${id}`);
    return { message: "Course deleted successfully" };
  }
}
