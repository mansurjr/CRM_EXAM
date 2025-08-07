import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { CourseService } from "./course.service";
import { Course } from "./entities/course.entity";
import { CreateCourseDto } from "./dto/create-course.dto";
import { UpdateCourseDto } from "./dto/update-course.dto";
import { CourseFilterDto } from "./dto/course-filter.dto";

@Resolver(() => Course)
export class CourseResolver {
  constructor(private readonly courseService: CourseService) {}

  @Mutation(() => Course)
  createCourse(@Args("createCourseInput") createCourseDto: CreateCourseDto) {
    return this.courseService.create(createCourseDto);
  }

  @Query(() => [Course])
  courses(@Args("filter", { nullable: true }) filter?: CourseFilterDto) {
    return this.courseService.findAll(filter);
  }

  @Query(() => Course)
  course(@Args("id", { type: () => Int }) id: number) {
    return this.courseService.findOne(id);
  }

  @Mutation(() => Course)
  updateCourse(
    @Args("id", { type: () => Int }) id: number,
    @Args("updateCourseInput") updateCourseDto: UpdateCourseDto
  ) {
    return this.courseService.update(id, updateCourseDto);
  }

  @Mutation(() => Course)
  removeCourse(@Args("id", { type: () => Int }) id: number) {
    return this.courseService.remove(id);
  }
}
