// src/auth/auth.service.ts
import { Injectable, UnauthorizedException, Logger } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { BcryptService } from "../bcrypt/bcrypt.service";
import { TokensService, JwtPayload } from "../tokens/tokens.service";
import { SignInDto } from "./dto/signIn-dto";
import { Response, Request } from "express";

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
    private readonly tokensService: TokensService
  ) {}

@Injectable()
  export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
    private readonly tokensService: TokensService
  ) { }

  async signIn({ uniqueId, password, type }: SignInDto, res: Response) {
    let account: any;

    if (type === "user") {
      account = await this.prisma.user.findUnique({ where: { uniqueId } });
    } else if (type === "teacher") {
      account = await this.prisma.teacher.findUnique({ where: { uniqueId } });
    } else {
      throw new BadRequestException("Invalid login type");
    }

    if (!account) {
      this.logger.warn(`SignIn failed: ${type} with uniqueId ${uniqueId} not found`);
      throw new UnauthorizedException("Invalid credentials");
    }

    const isPasswordValid = await this.bcrypt.comparePassword(
      password,
      account.password
    );
    if (!isPasswordValid) {
      this.logger.warn(`SignIn failed: wrong password for ${type} ${uniqueId}`);
      throw new UnauthorizedException("Invalid credentials");
    }

    const payload: JwtPayload = {
      sub: account.id,
      role: account.role, // role from db (string)
      uniqueId: account.uniqueId,
      type,
    };

    const tokens = await this.tokensService.generateTokens(payload);

    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
    });

    this.logger.log(`${type} ${uniqueId} signed in successfully`);

    return { accessToken: tokens.accessToken };
  }
}
  async refresh(token: string, res: Response) {
    const payload = await this.tokensService.verifyRefreshToken(token);

    await this.tokensService.removeRefreshToken(token);

    const newTokens = await this.tokensService.generateTokens({
      sub: payload.sub,
      role: payload.role,
      uniqueId: payload.uniqueId,
      type: payload.type,
    });

    res.cookie("refreshToken", newTokens.refreshToken, {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000,
    });

    this.logger.log(`Refreshed tokens for user ${payload.uniqueId}`);
    return { accessToken: newTokens.accessToken };
  }

  async logout(token: string, res: Response) {
    await this.tokensService.removeRefreshToken(token);
    res.clearCookie("refreshToken");

    this.logger.log(
      "User logged out, refresh token removed and cookie cleared"
    );

    return { message: "Logged out successfully" };
  }
}