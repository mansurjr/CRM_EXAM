import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { StudentService } from "./students.service";
import { Student } from "./entities/student.entity";
import { CreateStudentDto } from "./dto/create-student.dto";
import { UpdateStudentDto } from "./dto/update-student.dto";

@Resolver(() => Student)
export class StudentResolver {
  constructor(private readonly studentService: StudentService) {}

  @Mutation(() => Student)
  createStudent(@Args("input") input: CreateStudentDto) {
    return this.studentService.create(input);
  }

  @Query(() => [Student], { name: "students" })
  findAllStudents() {
    return this.studentService.findAll();
  }

  @Query(() => Student, { name: "student" })
  findOneStudent(@Args("id", { type: () => Int }) id: number) {
    return this.studentService.findOne(id);
  }

  @Mutation(() => Student)
  updateStudent(
    @Args("id", { type: () => Int }) id: number,
    @Args("input") input: UpdateStudentDto
  ) {
    return this.studentService.update(id, input);
  }

  @Mutation(() => Boolean)
  removeStudent(@Args("id", { type: () => Int }) id: number) {
    return this.studentService.remove(id).then(() => true);
  }
}
