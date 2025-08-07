import { Module } from "@nestjs/common";
import { StudentService } from "./students.service";
import { StudentController } from "./students.controller";
import { BcryptModule } from "../bcrypt/bcrypt.module";
import { MailModule } from "../mail/mail.module";

@Module({
  controllers: [StudentController],
  providers: [StudentService],
  exports: [StudentService],
  imports: [BcryptModule, MailModule],
})
export class StudentsModule {}
