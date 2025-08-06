import { Module } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { TokensModule } from "../tokens/tokens.module";
import { BcryptModule } from "../bcrypt/bcrypt.module";
import { AuthController } from "./auth.controller";
import { PassportModule } from "@nestjs/passport";
import { JwtStrategy } from "../common/strategies/jwt.strategies";
import { RefreshJwtStrategy } from "../common/strategies/refreshJwt.strategy";

@Module({
  imports: [TokensModule, BcryptModule],
  controllers: [AuthController,],
  providers: [AuthService, JwtStrategy, RefreshJwtStrategy],
})
export class AuthModule {}