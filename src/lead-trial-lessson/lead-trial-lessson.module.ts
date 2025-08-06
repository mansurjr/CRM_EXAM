import { Module } from "@nestjs/common";
import { LeadTrialLessonService } from "./lead-trial-lessson.service";
import { LeadTrialLessonController } from "./lead-trial-lessson.controller";

@Module({
  controllers: [LeadTrialLessonController],
  providers: [LeadTrialLessonService],
})
export class LeadTrialLesssonModule {}
