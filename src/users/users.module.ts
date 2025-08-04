import { Module } from "@nestjs/common";
import { UsersService } from "./rest/users.service";
import { UsersController } from "./rest/users.controller";
import { BcryptModule } from "../bcrypt/bcrypt.module";
import { UsersResolver } from "./graph/user.reslover";

@Module({
  controllers: [UsersController],
  providers: [UsersService, UsersResolver],
  exports: [UsersService],
  imports: [BcryptModule],
})
export class UsersModule {}
