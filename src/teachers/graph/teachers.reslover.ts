import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { TeacherService } from "../rest/teachers.service";
import { Teacher } from "../entities/teacher.entity";
import { CreateTeacherInput } from "../dto/create-teacher.dto";
import { UpdateTeacherInput } from "../dto/update-teacher.dto";
import { TeacherFilterInput } from "../dto/teacher-filter.dto";

@Resolver(() => Teacher)
export class TeacherResolver {
  constructor(private readonly teacherService: TeacherService) {}

  @Mutation(() => Teacher, { name: "CreateTeacher" })
  async createTeacher(
    @Args("createTeacherInput") createTeacherInput: CreateTeacherInput
  ): Promise<Teacher> {
    return this.teacherService.create(createTeacherInput);
  }

  @Query(() => [Teacher], { name: "GetAllTeacher" })
  async findAll(
    @Args("filter", { type: () => TeacherFilterInput, nullable: true })
    filter?: TeacherFilterInput
  ): Promise<Teacher[]> {
    const safeFilter = filter ?? {
      skip: 0,
      take: 10,
      sortBy: "createdAt",
      sortOrder: "desc",
    };
    const { teachers } = await this.teacherService.findAll(safeFilter);
    return teachers;
  }

  @Query(() => Teacher, { name: "GetOneTeacher" })
  async findOne(@Args("id", { type: () => Int }) id: number): Promise<Teacher> {
    return this.teacherService.findOne(id);
  }

  @Mutation(() => Teacher, { name: "UpdateTeacher" })
  async updateTeacher(
    @Args("id", { type: () => Int }) id: number,
    @Args("updateTeacherInput") updateTeacherInput: UpdateTeacherInput
  ): Promise<Teacher> {
    return this.teacherService.update(id, updateTeacherInput);
  }

  @Mutation(() => Boolean, { name: "RemoveTeacher" })
  async removeTeacher(
    @Args("id", { type: () => Int }) id: number
  ): Promise<boolean> {
    await this.teacherService.remove(id);
    return true;
  }
}
