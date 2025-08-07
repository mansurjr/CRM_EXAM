import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
} from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateLeadDto } from "./dto/create-lead.dto";
import { UpdateLeadDto } from "./dto/update-lead.dto";

@Injectable()
export class LeadService {
  private readonly logger = new Logger(LeadService.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateLeadDto) {
    this.logger.log(`Creating a new lead with name: ${dto.fullName}`);

    const { groupId, ...rest } = dto;

    try {
      const lead = await this.prisma.lead.create({
        data: {
          ...rest,
          ...(groupId && { group: { connect: { id: groupId } } }),
        },
        include: { group: true },
      });

      this.logger.log(`Lead created successfully with ID: ${lead.id}`);
      return lead;
    } catch (error) {
      this.logger.error(`Failed to create lead`, error.stack);
      throw new InternalServerErrorException("Could not create lead");
    }
  }

  async findAll() {
    this.logger.log("Fetching all leads...");
    try {
      const leads = await this.prisma.lead.findMany({
        include: { group: true },
      });
      this.logger.log(`Found ${leads.length} leads`);
      return leads;
    } catch (error) {
      this.logger.error("Failed to fetch leads", error.stack);
      throw new InternalServerErrorException("Could not fetch leads");
    }
  }

  async findOne(id: number) {
    this.logger.log(`Fetching lead with ID: ${id}`);
    try {
      const lead = await this.prisma.lead.findUnique({
        where: { id },
        include: { group: true },
      });

      if (!lead) {
        this.logger.warn(`Lead with ID ${id} not found`);
        throw new NotFoundException(`Lead ${id} not found`);
      }

      this.logger.log(`Lead with ID ${id} found`);
      return lead;
    } catch (error) {
      this.logger.error(`Error while fetching lead ${id}`, error.stack);
      throw error;
    }
  }

  async update(id: number, dto: UpdateLeadDto) {
    this.logger.log(`Updating lead with ID: ${id}`);

    await this.findOne(id); // Check existence first

    const { groupId, ...rest } = dto;

    try {
      const updatedLead = await this.prisma.lead.update({
        where: { id },
        data: {
          ...rest,
          ...(groupId && { group: { connect: { id: groupId } } }),
        },
        include: { group: true },
      });

      this.logger.log(`Lead ${id} updated successfully`);
      return updatedLead;
    } catch (error) {
      this.logger.error(`Failed to update lead ${id}`, error.stack);
      throw new InternalServerErrorException("Could not update lead");
    }
  }

  async remove(id: number) {
    this.logger.log(`Removing lead with ID: ${id}`);
    await this.findOne(id);

    try {
      const deletedLead = await this.prisma.lead.delete({
        where: { id },
      });

      this.logger.log(`Lead ${id} deleted successfully`);
      return { success: true, deletedLead };
    } catch (error) {
      this.logger.error(`Failed to delete lead ${id}`, error.stack);
      throw new InternalServerErrorException("Could not delete lead");
    }
  }
}