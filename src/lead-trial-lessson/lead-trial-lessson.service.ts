import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateLeadTrialLessonDto } from "./dto/create-lead-trial-lessson.dto";
import { UpdateLeadTrialLessonDto } from "./dto/update-lead-trial-lessson.dto";

@Injectable()
export class LeadTrialLessonService {
  private readonly logger = new Logger(LeadTrialLessonService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateLeadTrialLessonDto) {
    try {
      const lead = await this.prisma.lead.findUnique({
        where: { id: dto.leadId },
      });
      if (!lead) {
        this.logger.warn(`Lead with ID ${dto.leadId} not found`);
        throw new NotFoundException(`Lead with ID ${dto.leadId} not found`);
      }

      // Validate lesson
      const lesson = await this.prisma.lesson.findUnique({
        where: { id: dto.lessonId },
      });
      if (!lesson) {
        this.logger.warn(`Lesson with ID ${dto.lessonId} not found`);
        throw new NotFoundException(`Lesson with ID ${dto.lessonId} not found`);
      }

      // Create
      const created = await this.prisma.leadTrialLesson.create({ data: dto });
      this.logger.log(`Created LeadTrialLesson ID ${created.id}`);
      return created;
    } catch (err) {
      this.logger.error("Create LeadTrialLesson failed", err.stack);
      throw new InternalServerErrorException(
        "Could not create LeadTrialLesson"
      );
    }
  }

  async findAll() {
    try {
      return await this.prisma.leadTrialLesson.findMany({
        include: { lesson: true },
      });
    } catch (err) {
      this.logger.error("FindAll failed", err.stack);
      throw new InternalServerErrorException("Could not fetch trial lessons");
    }
  }

  async findOne(id: number) {
    const item = await this.prisma.leadTrialLesson.findUnique({
      where: { id },
      include: { lesson: true },
    });

    if (!item) throw new NotFoundException(`LeadTrialLesson ${id} not found`);
    return item;
  }

  async update(id: number, dto: UpdateLeadTrialLessonDto) {
    const existing = await this.prisma.leadTrialLesson.findUnique({
      where: { id },
    });
    if (!existing)
      throw new NotFoundException(`LeadTrialLesson ${id} not found`);

    try {
      // Validate lesson if updating lessonId
      if (dto.lessonId) {
        const lesson = await this.prisma.lesson.findUnique({
          where: { id: dto.lessonId },
        });
        if (!lesson) {
          this.logger.warn(`Lesson with ID ${dto.lessonId} not found`);
          throw new NotFoundException(
            `Lesson with ID ${dto.lessonId} not found`
          );
        }
      }

      // Validate lead if updating leadId
      if (dto.leadId) {
        const lead = await this.prisma.lead.findUnique({
          where: { id: dto.leadId },
        });
        if (!lead) {
          this.logger.warn(`Lead with ID ${dto.leadId} not found`);
          throw new NotFoundException(`Lead with ID ${dto.leadId} not found`);
        }
      }

      const updated = await this.prisma.leadTrialLesson.update({
        where: { id },
        data: dto,
      });

      this.logger.log(`Updated LeadTrialLesson ID ${id}`);
      return updated;
    } catch (err) {
      this.logger.error(`Update LeadTrialLesson ID ${id} failed`, err.stack);
      throw new InternalServerErrorException(
        "Could not update LeadTrialLesson"
      );
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.leadTrialLesson.delete({ where: { id } });
      this.logger.log(`Deleted LeadTrialLesson ID ${id}`);
      return { success: true };
    } catch (err) {
      this.logger.error(`Delete LeadTrialLesson ID ${id} failed`, err.stack);
      throw new InternalServerErrorException(
        "Could not delete LeadTrialLesson"
      );
    }
  }
}
