import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { LessonsService } from "./lesson.service";
import { Lesson } from "./entities/lesson.entity";
import { CreateLessonDto } from "./dto/create-lesson.dto";
import { UpdateLessonDto } from "./dto/update-lesson.dto";

@Resolver(() => Lesson)
export class LessonsResolver {
  constructor(private readonly lessonsService: LessonsService) {}

  @Mutation(() => Lesson)
  createLesson(@Args("input") input: CreateLessonDto): Promise<Lesson> {
    return this.lessonsService.create(input);
  }

  @Query(() => [Lesson], { name: "lessons" })
  findAll(): Promise<Lesson[]> {
    return this.lessonsService.findAll();
  }

  @Query(() => Lesson, { name: "lesson" })
  findOne(@Args("id", { type: () => Int }) id: number): Promise<Lesson> {
    return this.lessonsService.findOne(id);
  }

  @Mutation(() => Lesson)
  updateLesson(
    @Args("id", { type: () => Int }) id: number,
    @Args("input") input: UpdateLessonDto
  ): Promise<Lesson> {
    return this.lessonsService.update(id, input);
  }

  @Mutation(() => Boolean)
  removeLesson(
    @Args("id", { type: () => Int }) id: number
  ): Promise<{ success: boolean }> {
    return this.lessonsService.remove(id);
  }
}
