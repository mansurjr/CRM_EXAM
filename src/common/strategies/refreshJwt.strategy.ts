import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Strategy } from "passport-jwt";
import { Request } from "express";
import { TokensService, JwtPayload } from "../../tokens/tokens.service";

@Injectable()
export class RefreshJwtStrategy extends PassportStrategy(
  Strategy,
  "jwt-refresh"
) {
  constructor(private readonly tokensService: TokensService) {
    super({
      jwtFromRequest: (req: Request) => req?.cookies?.refreshToken || null,
      secretOrKey: process.env.JWT_REFRESH_SECRET,
      passReqToCallback: true,
    });
  }

  async validate(req: Request, payload: JwtPayload): Promise<any> {
    const token = req.cookies?.refreshToken;
    if (!token) {
      throw new UnauthorizedException("No refresh token found");
    }

    const dbToken = await this.tokensService.findValidRefreshToken(token);
    if (!dbToken) {
      throw new UnauthorizedException("Refresh token is invalid or expired");
    }
    return {
      ...payload,
      refreshToken: token,
    };
  }
}
