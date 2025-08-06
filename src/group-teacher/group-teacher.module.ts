import { Module } from "@nestjs/common";
import { GroupTeacherService } from "./group-teacher.service";
import { GroupTeacherController } from "./group-teacher.controller";
import { GroupTeacherResolver } from "./group-teacher.resolver";

@Module({
  controllers: [GroupTeacherController],
  providers: [GroupTeacherService, GroupTeacherResolver],
})
export class GroupTeacherModule {}
