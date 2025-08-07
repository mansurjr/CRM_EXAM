import {
  Injectable,
  Logger,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { CreateUserInput } from "../dto/create-user.dto";
import { UpdateUserInput } from "../dto/update-user.dto";
import { Role, User } from "@prisma/client";
import { BcryptService } from "../../bcrypt/bcrypt.service";
import * as crypto from "crypto";
import { generateUniqueUserId } from "../../utils/generateId";
import { MailService } from "../../mail/mail.service";

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
    private readonly mailService: MailService
  ) {}

  async create(createUserInput: CreateUserInput): Promise<User> {
    const { phone, email, fullName, role, ...rest } = createUserInput;

    if (role === Role.SUPERADMIN) {
      throw new ForbiddenException(
        "You are not allowed to create a superadmin"
      );
    }

    const existing = await this.prisma.user.findUnique({ where: { phone } });
    if (existing) {
      throw new BadRequestException("User with this phone already exists");
    }

    const generatedPassword = crypto.randomBytes(4).toString("hex");
    const hashedPassword = await this.bcrypt.hashPassword(generatedPassword);
    const uniqueId = await generateUniqueUserId();

    try {
      const user = await this.prisma.user.create({
        data: {
          uniqueId,
          phone,
          email,
          fullName,
          role,
          password: hashedPassword,
          ...rest,
        },
      });

      this.logger.log(
        `Created user with ID: ${user.id}, Phone: ${user.phone}, uniqueId: ${user.uniqueId}`
      );

      // Send credentials if email exists
      await this.mailService.sendCredentialsIfEmailExists({
        fullName: user.fullName,
        email: user.email,
        uniqueId: user.uniqueId,
        password: generatedPassword,
        role: user.role,
      });

      return { ...user, password: generatedPassword };
    } catch (error) {
      this.logger.error(`Failed to create user: ${error.message}`, error.stack);
      throw new BadRequestException("Failed to create user");
    }
  }

  async findAll(
    skip = 0,
    take = 10,
    sortBy: keyof User = "createdAt",
    sortOrder: "asc" | "desc" = "desc",
    search?: string
  ): Promise<{ items: User[]; total: number }> {
    const validSortFields: (keyof User)[] = [
      "fullName",
      "phone",
      "uniqueId",
      "createdAt",
      "updatedAt",
    ];

    if (!validSortFields.includes(sortBy)) {
      this.logger.warn(`Invalid sortBy field: ${sortBy}`);
      throw new BadRequestException(
        `Invalid sortBy field. Must be one of: ${validSortFields.join(", ")}`
      );
    }

    let where = {};
    if (search && search.trim()) {
      const clean = search.trim();
      where = {
        OR: [
          { fullName: { contains: clean, mode: "insensitive" } },
          { uniqueId: { contains: clean, mode: "insensitive" } },
        ],
      };
    }

    try {
      const [data, total] = await this.prisma.$transaction([
        this.prisma.user.findMany({
          skip,
          take,
          orderBy: { [sortBy]: sortOrder },
          where,
        }),
        this.prisma.user.count({ where }),
      ]);

      this.logger.log(`Fetched ${data.length} users (total: ${total})`);
      return { items: data, total };
    } catch (error) {
      this.logger.error(`Failed to fetch users: ${error.message}`, error.stack);
      throw new BadRequestException("Failed to fetch users");
    }
  }

  async findOne(id: number): Promise<User> {
    try {
      const user = await this.prisma.user.findUnique({ where: { id } });
      if (!user) {
        this.logger.warn(`User with ID ${id} not found`);
        throw new NotFoundException("User not found");
      }
      this.logger.log(`Fetched user with ID: ${id}`);
      return user;
    } catch (error) {
      this.logger.error(
        `Error fetching user ID ${id}: ${error.message}`,
        error.stack
      );
      throw error;
    }
  }

  async update(id: number, updateUserInput: UpdateUserInput): Promise<User> {
    try {
      const existing = await this.prisma.user.findUnique({ where: { id } });
      if (!existing) {
        throw new NotFoundException("User not found");
      }

      const updated = await this.prisma.user.update({
        where: { id },
        data: updateUserInput,
      });
      this.logger.log(`Updated user with ID: ${id}`);
      return updated;
    } catch (error) {
      this.logger.error(
        `Failed to update user ID ${id}: ${error.message}`,
        error.stack
      );
      throw new BadRequestException("Failed to update user");
    }
  }

  async remove(id: number): Promise<void> {
    try {
      const existing = await this.prisma.user.findUnique({ where: { id } });
      if (!existing) {
        throw new NotFoundException("User not found");
      }

      await this.prisma.user.delete({ where: { id } });
      this.logger.log(`Deleted user with ID: ${id}`);
    } catch (error) {
      this.logger.error(
        `Failed to delete user ID ${id}: ${error.message}`,
        error.stack
      );
      throw new BadRequestException("Failed to delete user");
    }
  }
}
