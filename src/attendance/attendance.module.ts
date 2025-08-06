import { Module } from "@nestjs/common";
import { AttendanceService } from "./attendance.service";
import { AttendanceController } from "./attendance.controller";
import { AttendanceResolver } from "./attendance.resolver";

@Module({
  controllers: [AttendanceController],
  providers: [AttendanceService, AttendanceResolver],
})
export class AttendanceModule {}