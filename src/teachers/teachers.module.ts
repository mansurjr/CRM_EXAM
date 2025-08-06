import { Module } from "@nestjs/common";
import { TeacherService } from "./rest/teachers.service";
import { TeacherResolver } from "./graph/teachers.reslover";
import { TeacherController } from "./rest/teachers.controller";
import { BcryptModule } from "../bcrypt/bcrypt.module";

@Module({
  providers: [TeacherService, TeacherResolver],
  controllers: [TeacherController],
  exports: [TeacherService],
  imports: [BcryptModule],
})
export class TeacherModule {}
