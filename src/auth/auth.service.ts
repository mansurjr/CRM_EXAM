import {
  Injectable,
  Logger,
  UnauthorizedException,
  BadRequestException,
} from "@nestjs/common";
import { Response } from "express";
import { PrismaService } from "../prisma/prisma.service";
import { BcryptService } from "../bcrypt/bcrypt.service";
import {
  TokensService,
  JwtPayload,
  TokenUserType,
} from "../tokens/tokens.service";
import { SignInDto } from "./dto/signIn-dto";

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
    private readonly tokensService: TokensService
  ) {}

  async signIn({ uniqueId, password, type }: SignInDto, res: Response) {
    if (!Object.values(TokenUserType).includes(type as TokenUserType)) {
      throw new BadRequestException("Invalid login type");
    }

    return this.validateAndGenerateTokens(
      { uniqueId, password, type: type as TokenUserType },
      res
    );
  }

  async signInStudent(
    { uniqueId, password }: { uniqueId: string; password: string },
    res: Response
  ) {
    return this.validateAndGenerateTokens(
      { uniqueId, password, type: "student" as TokenUserType },
      res
    );
  }

  private async validateAndGenerateTokens(
    {
      uniqueId,
      password,
      type,
    }: {
      uniqueId: string;
      password: string;
      type: TokenUserType | "student";
    },
    res: Response
  ) {
    let account: any;

    if (type === TokenUserType.USER) {
      account = await this.prisma.user.findUnique({ where: { uniqueId } });
    } else if (type === TokenUserType.TEACHER) {
      account = await this.prisma.teacher.findUnique({ where: { uniqueId } });
    } else if (type === "student") {
      account = await this.prisma.student.findUnique({ where: { uniqueId } });
    }

    if (!account) {
      this.logger.warn(
        `SignIn failed: ${type} with uniqueId ${uniqueId} not found`
      );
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
      role: type === "student" ? "STUDENT" : (account.role ?? "USER"),
      uniqueId: account.uniqueId,
      type: type === "student" ? TokenUserType.USER : (type as TokenUserType),
    };

    const tokens = await this.tokensService.generateTokens(payload);

    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 days
    });

    this.logger.log(`${type} ${uniqueId} signed in successfully`);

    return {
      message: "Signed in successfully",
      accessToken: tokens.accessToken,
    };
  }

  async refresh(token: string, res: Response) {
    const payload = await this.tokensService.verifyRefreshToken(token);

    await this.tokensService.removeRefreshToken(token, payload.type);

    const newTokens = await this.tokensService.generateTokens(payload);

    res.cookie("refreshToken", newTokens.refreshToken, {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000,
    });

    this.logger.log(`Refreshed tokens for ${payload.type} ${payload.uniqueId}`);

    return { accessToken: newTokens.accessToken };
  }

  async logout(token: string, res: Response) {
    const payload = await this.tokensService.verifyRefreshToken(token);

    await this.tokensService.removeRefreshToken(token, payload.type);

    res.clearCookie("refreshToken");

    this.logger.log(
      `${payload.type} ${payload.uniqueId} logged out, refresh token removed and cookie cleared`
    );

    return { message: "Logged out successfully" };
  }
}
