import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { AttendanceService } from "./attendance.service";
import { Attendance } from "./entities/attendance.entity";
import { CreateAttendanceDto } from "./dto/create-attendance.dto";
import { UpdateAttendanceDto } from "./dto/update-attendance.dto";
import { Logger } from "@nestjs/common";

@Resolver(() => Attendance)
export class AttendanceResolver {
  private readonly logger = new Logger(AttendanceResolver.name);

  constructor(private readonly attendanceService: AttendanceService) {}

  @Mutation(() => Attendance, { name: "createAttendance" })
  async createAttendance(
    @Args("input") input: CreateAttendanceDto
  ): Promise<Attendance> {
    this.logger.log("Creating attendance via GraphQL");
    return this.attendanceService.create(input);
  }

  @Query(() => [Attendance], { name: "attendances" })
  async findAll(): Promise<Attendance[]> {
    return this.attendanceService.findAll();
  }

  @Query(() => Attendance, { name: "attendance" })
  async findOne(
    @Args("id", { type: () => Int }) id: number
  ): Promise<Attendance> {
    return this.attendanceService.findOne(id);
  }

  @Mutation(() => Attendance, { name: "updateAttendance" })
  async updateAttendance(
    @Args("id", { type: () => Int }) id: number,
    @Args("input") input: UpdateAttendanceDto
  ): Promise<Attendance> {
    return this.attendanceService.update(id, input);
  }

  @Mutation(() => Boolean, { name: "removeAttendance" })
  async removeAttendance(
    @Args("id", { type: () => Int }) id: number
  ): Promise<boolean> {
    await this.attendanceService.remove(id);
    return true;
  }
}
