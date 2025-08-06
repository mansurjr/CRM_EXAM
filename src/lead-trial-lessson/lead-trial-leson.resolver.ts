import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { LeadTrialLessonService } from "./lead-trial-lessson.service";
import { LeadTrialLesson } from "./entities/lead-trial-lessson.entity";
import { CreateLeadTrialLessonDto } from "./dto/create-lead-trial-lessson.dto";
import { UpdateLeadTrialLessonDto } from "./dto/update-lead-trial-lessson.dto";

@Resolver(() => LeadTrialLesson)
export class LeadTrialLessonResolver {
  constructor(private readonly service: LeadTrialLessonService) {}

  @Mutation(() => LeadTrialLesson)
  createLeadTrialLesson(@Args("input") input: CreateLeadTrialLessonDto) {
    return this.service.create(input);
  }

  @Query(() => [LeadTrialLesson])
  leadTrialLessons() {
    return this.service.findAll();
  }

  @Query(() => LeadTrialLesson)
  leadTrialLesson(@Args("id", { type: () => Int }) id: number) {
    return this.service.findOne(id);
  }

  @Mutation(() => LeadTrialLesson)
  updateLeadTrialLesson(
    @Args("id", { type: () => Int }) id: number,
    @Args("input") input: UpdateLeadTrialLessonDto
  ) {
    return this.service.update(id, input);
  }

  @Mutation(() => Boolean)
  removeLeadTrialLesson(@Args("id", { type: () => Int }) id: number) {
    return this.service.remove(id).then(() => true);
  }
}
