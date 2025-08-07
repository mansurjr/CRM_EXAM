import {
  Injectable,
  Logger,
  UnauthorizedException,
  BadRequestException,
  NotFoundException,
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
import * as crypto from "crypto";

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
      { uniqueId, password, type: TokenUserType.STUDENT },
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
      type: TokenUserType;
    },
    res: Response
  ) {
    let account: any;

    switch (type) {
      case TokenUserType.USER:
        account = await this.prisma.user.findUnique({ where: { uniqueId } });
        break;
      case TokenUserType.TEACHER:
        account = await this.prisma.teacher.findUnique({ where: { uniqueId } });
        break;
      case TokenUserType.STUDENT:
        account = await this.prisma.student.findUnique({ where: { uniqueId } });
        break;
      default:
        throw new BadRequestException("Unsupported login type");
    }

    if (!account) {
      this.logger.warn(`Sign-in failed: ${type} ${uniqueId} not found`);
      throw new UnauthorizedException("Invalid credentials");
    }

    const isPasswordValid = await this.bcrypt.comparePassword(
      password,
      account.password
    );

    if (!isPasswordValid) {
      this.logger.warn(
        `Sign-in failed: invalid password for ${type} ${uniqueId}`
      );
      throw new UnauthorizedException("Invalid credentials");
    }

    const payload: JwtPayload = {
      sub: account.id,
      role: account.role ?? type.toUpperCase(),
      uniqueId: account.uniqueId,
      type: type,
    };

    const tokens = await this.tokensService.generateTokens(payload);

    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000,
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

    this.logger.log(`${payload.type} ${payload.uniqueId} logged out`);

    return { message: "Logged out successfully" };
  }

  // --- New: Forgot Password ---
  async forgotPassword(email: string, type: TokenUserType) {
    let account: any;

    switch (type) {
      case TokenUserType.USER:
        account = await this.prisma.user.findUnique({ where: { email } });
        break;
      case TokenUserType.TEACHER:
        account = await this.prisma.teacher.findUnique({ where: { email } });
        break;
      case TokenUserType.STUDENT:
        account = await this.prisma.student.findUnique({ where: { email } });
        break;
      default:
        throw new BadRequestException("Unsupported user type");
    }

    if (!account) {
      this.logger.warn(
        `Forgot password: ${type} with email ${email} not found`
      );
      throw new NotFoundException("Account not found");
    }

    const resetLink = crypto.randomBytes(20).toString("hex");

    // Save resetLink to the user
    switch (type) {
      case TokenUserType.USER:
        await this.prisma.user.update({
          where: { id: account.id },
          data: { resetLink },
        });
        break;
      case TokenUserType.TEACHER:
        await this.prisma.teacher.update({
          where: { id: account.id },
          data: { resetLink },
        });
        break;
      case TokenUserType.STUDENT:
        await this.prisma.student.update({
          where: { id: account.id },
          data: { resetLink },
        });
        break;
    }

    this.logger.log(`Reset link generated for ${type} ${email}`);

    // TODO: Send reset email here with resetLink

    return { message: "Password reset email sent if account exists" };
  }

  // --- New: Reset Password ---
  async resetPassword(
    resetLink: string,
    newPassword: string,
    type: TokenUserType
  ) {
    let account: any;

    switch (type) {
      case TokenUserType.USER:
        account = await this.prisma.user.findUnique({ where: { resetLink } });
        break;
      case TokenUserType.TEACHER:
        account = await this.prisma.teacher.findUnique({
          where: { resetLink },
        });
        break;
      case TokenUserType.STUDENT:
        account = await this.prisma.student.findUnique({
          where: { resetLink },
        });
        break;
      default:
        throw new BadRequestException("Unsupported user type");
    }

    if (!account) {
      this.logger.warn(`Reset password failed: invalid reset link`);
      throw new BadRequestException("Invalid reset link");
    }

    const hashedPassword = await this.bcrypt.hashPassword(newPassword);

    switch (type) {
      case TokenUserType.USER:
        await this.prisma.user.update({
          where: { id: account.id },
          data: { password: hashedPassword, resetLink: null },
        });
        break;
      case TokenUserType.TEACHER:
        await this.prisma.teacher.update({
          where: { id: account.id },
          data: { password: hashedPassword, resetLink: null },
        });
        break;
      case TokenUserType.STUDENT:
        await this.prisma.student.update({
          where: { id: account.id },
          data: { password: hashedPassword, resetLink: null },
        });
        break;
    }

    this.logger.log(`Password reset successful for ${type} ID ${account.id}`);

    return { message: "Password reset successfully" };
  }
}
