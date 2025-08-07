import { Module } from "@nestjs/common";
import { UsersService } from "./rest/users.service";
import { UsersController } from "./rest/users.controller";
import { BcryptModule } from "../bcrypt/bcrypt.module";
import { UsersResolver } from "./graph/user.reslover";
import { MailModule } from "../mail/mail.module";

@Module({
  controllers: [UsersController],
  providers: [UsersService, UsersResolver],
  exports: [UsersService],
  imports: [BcryptModule, MailModule],
})
export class UsersModule {}