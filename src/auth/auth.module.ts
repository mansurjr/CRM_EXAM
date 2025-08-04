import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { TokensModule } from "../tokens/tokens.module";
import { BcryptModule } from "../bcrypt/bcrypt.module";
import { AuthController } from './auth.controller';

@Module({
  imports: [TokensModule, BcryptModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}