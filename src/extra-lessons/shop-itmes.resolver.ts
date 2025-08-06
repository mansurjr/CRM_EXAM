// src/extra-lessons/extra-lessons.resolver.ts
import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { ExtraLessonsService } from "./extra-lessons.service";
import { ExtraLesson } from "./entities/extra-lesson.entity";
import { CreateExtraLessonDto } from "./dto/create-extra-lesson.dto";
import { UpdateExtraLessonDto } from "./dto/update-extra-lesson.dto";

@Resolver(() => ExtraLesson)
export class ExtraLessonsResolver {
  constructor(private readonly service: ExtraLessonsService) {}

  @Mutation(() => ExtraLesson)
  createExtraLesson(@Args("input") input: CreateExtraLessonDto) {
    return this.service.create(input);
  }

  @Query(() => [ExtraLesson], { name: "extraLessons" })
  findAll() {
    return this.service.findAll();
  }

  @Query(() => ExtraLesson, { name: "extraLesson" })
  findOne(@Args("id", { type: () => Int }) id: number) {
    return this.service.findOne(id);
  }

  @Mutation(() => ExtraLesson)
  updateExtraLesson(
    @Args("id", { type: () => Int }) id: number,
    @Args("input") input: UpdateExtraLessonDto
  ) {
    return this.service.update(id, input);
  }

  @Mutation(() => Boolean)
  removeExtraLesson(@Args("id", { type: () => Int }) id: number) {
    return this.service.remove(id).then(() => true);
  }
}
