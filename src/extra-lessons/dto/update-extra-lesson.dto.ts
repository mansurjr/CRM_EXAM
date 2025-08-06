import { PartialType } from "@nestjs/swagger";
import { CreateExtraLessonDto } from "./create-extra-lesson.dto";
import { InputType } from "@nestjs/graphql";

@InputType()
export class UpdateExtraLessonDto extends PartialType(CreateExtraLessonDto) {}
