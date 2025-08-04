import {
  Controller,
  Post,
  Body,
  Req,
  Res,
  HttpCode,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiBody, ApiResponse, ApiOperation } from "@nestjs/swagger";
import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { SignInDto } from "./dto/signIn-dto";
import { JwtAuthGuard } from "../common/guards/auth.guard";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../common/decorators/getUser.decorator";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("sign-in")
  @HttpCode(200)
  @ApiOperation({ summary: "Sign in a user with uniqueId and password" })
  @ApiBody({ type: SignInDto })
  @ApiResponse({ status: 200, description: "User signed in successfully" })
  @ApiResponse({ status: 401, description: "Invalid credentials" })
  async signIn(@Body() dto: SignInDto, @Res() res: Response) {
    return this.authService.signIn(dto, res);
  }

  @UseGuards(JwtAuthGuard, AuthGuard("jwt-refresh"))
  @Post("refresh")
  @HttpCode(200)
  @ApiOperation({ summary: "Refresh tokens using refresh token cookie" })
  @ApiResponse({ status: 200, description: "Token refreshed successfully" })
  @ApiResponse({ status: 401, description: "Refresh token missing or invalid" })
  async refresh(@GetUser("refreshToken") token: string, @Res() res: Response) {
    return this.authService.refresh(token, res);
  }

  @Post("logout")
  @HttpCode(200)
  @ApiOperation({ summary: "Logout the user and revoke refresh token" })
  @ApiResponse({ status: 200, description: "User logged out successfully" })
  async logout(@Req() req: Request, @Res() res: Response) {
    const token = req.cookies?.refreshToken;
    return this.authService.logout(token, res);
  }
}
