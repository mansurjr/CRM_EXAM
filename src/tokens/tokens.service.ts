import { Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "../prisma/prisma.service";
import { add } from "date-fns";

export interface JwtPayload {
  sub: number;
  role: string;
  uniqueId: string;
  type: "user" | "teacher";
}

@Injectable()
export class TokensService {
  private readonly logger = new Logger(TokensService.name);

  private readonly JWT_ACCESS_SECRET: string;
  private readonly JWT_REFRESH_SECRET: string;
  private readonly JWT_ACCESS_EXPIRES_IN: string;
  private readonly JWT_REFRESH_EXPIRES_IN: string;

  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService
  ) {
    this.JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET!;
    this.JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;
    this.JWT_ACCESS_EXPIRES_IN = process.env.JWT_ACCESS_EXPIRES_IN || "15m";
    this.JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || "3d";
  }

  async generateTokens(payload: JwtPayload) {
    this.logger.debug(
      `Generating tokens for user ID: ${payload.sub}, role: ${payload.role}`
    );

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

    await this.prisma.jwtToken.create({
      data: {
        userId: payload.sub,
        token: refreshToken,
        expiresAt,
      },
    });

    this.logger.log(`Tokens issued for user ID: ${payload.sub}`);
    return { accessToken, refreshToken };
  }

  async verifyRefreshToken(token: string): Promise<JwtPayload> {
    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: this.JWT_REFRESH_SECRET,
      });

      const tokenRecord = await this.prisma.jwtToken.findUnique({
        where: { token },
      });

      if (!tokenRecord) {
        this.logger.warn(
          `Refresh token not found in DB for user ID: ${payload.sub}`
        );
        throw new UnauthorizedException("Refresh token is invalid or revoked");
      }

      this.logger.debug(`Verified refresh token for user ID: ${payload.sub}`);
      return payload;
    } catch (err) {
      this.logger.warn(`Refresh token verification failed: ${err.message}`);
      throw new UnauthorizedException("Refresh token is invalid");
    }
  }

  async removeRefreshToken(token: string): Promise<void> {
    await this.prisma.jwtToken.deleteMany({ where: { token } });
    this.logger.log(`Refresh token deleted`);
  }
  async findValidRefreshToken(token: string) {
    const tokenRecord = await this.prisma.jwtToken.findUnique({
      where: { token },
    });
    if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
      return null;
    }
    return tokenRecord;
  }
}
