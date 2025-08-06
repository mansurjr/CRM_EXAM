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

  @Mutation(() => Attendance)
  async createAttendance(
    @Args("input") input: CreateAttendanceDto
  ): Promise<Attendance> {
    this.logger.log("GraphQL: Creating attendance");
    return this.attendanceService.create(input);
  }

  @Query(() => [Attendance])
  async attendances(): Promise<Attendance[]> {
    return this.attendanceService.findAll();
  }

  @Query(() => Attendance)
  async attendance(@Args("id", { type: () => Int }) id: number) {
    return this.attendanceService.findOne(id);
  }

  @Mutation(() => Attendance)
  async updateAttendance(
    @Args("id", { type: () => Int }) id: number,
    @Args("input") input: UpdateAttendanceDto
  ): Promise<Attendance> {
    return this.attendanceService.update(id, input);
  }

  @Mutation(() => Boolean)
  async removeAttendance(@Args("id", { type: () => Int }) id: number) {
    await this.attendanceService.remove(id);
    return true;
  }
}
