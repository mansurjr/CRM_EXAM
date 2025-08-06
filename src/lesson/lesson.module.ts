import { Module } from "@nestjs/common";
import { LessonsService } from "./lesson.service";
import { LessonsController } from "./lesson.controller";
import { LessonsResolver } from "./lesson.resolver";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  controllers: [LessonsController],
  providers: [LessonsService, LessonsResolver],
})
export class LessonModule {}