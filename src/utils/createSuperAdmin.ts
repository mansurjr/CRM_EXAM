// src/common/init/app-initializer.service.ts
import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { BcryptService } from "../bcrypt/bcrypt.service";

@Injectable()
export class AppInitializerService implements OnModuleInit {
  private readonly logger = new Logger(AppInitializerService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService
  ) {}

  async onModuleInit() {
    await this.ensureSuperAdmin();
  }

  private async ensureSuperAdmin() {
    const existing = await this.prisma.user.findFirst({
      where: { role: "SUPERADMIN" },
    });

    if (existing) {
      this.logger.log("🟡 Super Admin already exists.");
      return;
    }

    const hashedPassword = await this.bcrypt.hashPassword("12345678");

    await this.prisma.user.create({
      data: {
        fullName: "Mansurbek Atayev",
        uniqueId: "123456",
        phone: "999999999",
        password: hashedPassword,
        role: "SUPERADMIN",
      },
    });

    this.logger.log("✅ Super Admin created successfully.");
  }
}