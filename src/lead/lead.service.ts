import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateLeadDto } from "./dto/create-lead.dto";
import { UpdateLeadDto } from "./dto/update-lead.dto";

@Injectable()
export class LeadsService {
  private readonly logger = new Logger(LeadsService.name);

  constructor(private prisma: PrismaService) {}

  async create(input: CreateLeadDto & { trialLessonIds?: number[] }) {
    this.logger.log("Creating lead...");

    const { trialLessonIds, ...leadData } = input;

    try {
      // Create lead
      const lead = await this.prisma.lead.create({
        data: leadData,
      });

      this.logger.log(`Lead created with ID ${lead.id}`);

      // If trialLessonIds are provided, validate and link
      if (trialLessonIds?.length) {
        const validLessons = await this.prisma.lesson.findMany({
          where: { id: { in: trialLessonIds } },
        });

        if (validLessons.length !== trialLessonIds.length) {
          const missing = trialLessonIds.filter(
            (id) => !validLessons.find((l) => l.id === id)
          );
          throw new NotFoundException(
            `Some lesson IDs not found: ${missing.join(", ")}`
          );
        }

        await this.prisma.leadTrialLesson.createMany({
          data: trialLessonIds.map((lessonId) => ({
            leadId: lead.id,
            lessonId,
          })),
        });

        this.logger.log(
          `Linked lead ${lead.id} to ${trialLessonIds.length} trial lessons`
        );
      }

      return lead;
    } catch (err) {
      this.logger.error("Failed to create lead", err.stack);
      throw new InternalServerErrorException("Could not create lead");
    }
  }

  async findAll() {
    try {
      return await this.prisma.lead.findMany({
        include: {
          LeadTrialLesson: {
            include: {
              lesson: true,
            },
          },
        },
      });
    } catch (err) {
      this.logger.error("Failed to fetch leads", err.stack);
      throw new InternalServerErrorException("Could not get leads");
    }
  }

  async findOne(id: number) {
    const lead = await this.prisma.lead.findUnique({
      where: { id },
      include: {
        LeadTrialLesson: {
          include: {
            lesson: true,
          },
        },
      },
    });
    if (!lead) throw new NotFoundException(`Lead ${id} not found`);
    return lead;
  }

  async update(id: number, input: UpdateLeadDto) {
    const existing = await this.prisma.lead.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Lead ${id} not found`);

    try {
      const updated = await this.prisma.lead.update({
        where: { id },
        data: input,
      });
      this.logger.log(`Lead ${id} updated successfully`);
      return updated;
    } catch (err) {
      this.logger.error(`Failed to update lead ${id}`, err.stack);
      throw new InternalServerErrorException("Could not update lead");
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.leadTrialLesson.deleteMany({ where: { leadId: id } });
      await this.prisma.lead.delete({ where: { id } });
      this.logger.log(`Lead ${id} deleted successfully`);
      return { success: true };
    } catch (err) {
      this.logger.error(`Failed to delete lead ${id}`, err.stack);
      throw new InternalServerErrorException("Could not delete lead");
    }
  }
}
