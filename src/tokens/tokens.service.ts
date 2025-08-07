import { Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "../prisma/prisma.service";
import { add } from "date-fns";

export enum TokenUserType {
  USER = "user",
  TEACHER = "teacher",
  STUDENT = "student",
}

export interface JwtPayload {
  sub: number;
  role: string;
  uniqueId: string;
  type: TokenUserType;
}

@Injectable()
export class TokensService {
  private readonly logger = new Logger(TokensService.name);

  private readonly JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
  private readonly JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
  private readonly JWT_ACCESS_EXPIRES_IN =
    process.env.JWT_ACCESS_EXPIRES_IN || "15m";
  private readonly JWT_REFRESH_EXPIRES_IN =
    process.env.JWT_REFRESH_EXPIRES_IN || "3d";

  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService
  ) {
    if (!this.JWT_ACCESS_SECRET || !this.JWT_REFRESH_SECRET) {
      this.logger.error("JWT secrets are missing in .env file!");
    }
  }

  async generateTokens(payload: JwtPayload) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.JWT_ACCESS_SECRET,
        expiresIn: this.JWT_ACCESS_EXPIRES_IN,
      }),
      this.jwtService.signAsync(payload, {
        secret: this.JWT_REFRESH_SECRET,
        expiresIn: this.JWT_REFRESH_EXPIRES_IN,
      }),
    ]);

    const expiresAt = add(new Date(), { days: 3 });

    switch (payload.type) {
      case TokenUserType.USER:
        await this.prisma.jwtToken.create({
          data: {
            userId: payload.sub,
            token: refreshToken,
            expiresAt,
          },
        });
        break;
      case TokenUserType.TEACHER:
        await this.prisma.teacherJwtToken.create({
          data: {
            teacherId: payload.sub,
            token: refreshToken,
            expiresAt,
          },
        });
        break;
      case TokenUserType.STUDENT:
        await this.prisma.studentJwtToken.create({
          data: {
            studentId: payload.sub,
            token: refreshToken,
            expiresAt,
          },
        });
        break;
      default:
        this.logger.error(`Unsupported user type: ${payload.type}`);
        throw new UnauthorizedException("Unsupported user type");
    }

    this.logger.log(`Tokens issued for ${payload.type} (ID: ${payload.sub})`);

    return { accessToken, refreshToken };
  }

  async verifyRefreshToken(token: string): Promise<JwtPayload> {
    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: this.JWT_REFRESH_SECRET,
      });

      const tokenExists =
        payload.type === TokenUserType.USER
          ? await this.prisma.jwtToken.findUnique({ where: { token } })
          : payload.type === TokenUserType.TEACHER
            ? await this.prisma.teacherJwtToken.findUnique({ where: { token } })
            : await this.prisma.studentJwtToken.findUnique({
                where: { token },
              });

      if (!tokenExists) {
        this.logger.warn(
          `Refresh token not found for ${payload.type} (ID: ${payload.sub})`
        );
        throw new UnauthorizedException("Refresh token not found or revoked");
      }

      return payload;
    } catch (err: any) {
      this.logger.error("Failed to verify refresh token", err?.stack || err);
      throw new UnauthorizedException("Invalid refresh token");
    }
  }

  async removeRefreshToken(token: string, type: TokenUserType) {
    switch (type) {
      case TokenUserType.USER:
        await this.prisma.jwtToken.deleteMany({ where: { token } });
        break;
      case TokenUserType.TEACHER:
        await this.prisma.teacherJwtToken.deleteMany({ where: { token } });
        break;
      case TokenUserType.STUDENT:
        await this.prisma.studentJwtToken.deleteMany({ where: { token } });
        break;
    }

    this.logger.log(`Refresh token deleted for ${type}`);
  }
}
