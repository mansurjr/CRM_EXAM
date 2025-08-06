import {
  Controller,
  Post,
  Body,
  Req,
  Res,
  HttpCode,
  UseGuards,
  Get,
} from "@nestjs/common";
import { ApiTags, ApiBody, ApiResponse, ApiOperation } from "@nestjs/swagger";
import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import { SignInDto } from "./dto/signIn-dto";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../common/decorators/getUser.decorator";
import { JwtAuthGuard } from "../common/guards/auth.guard";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("sign-in")
  @HttpCode(200)
  @ApiOperation({ summary: "Sign in as user or teacher" })
  @ApiBody({ type: SignInDto })
  @ApiResponse({ status: 200, description: "Signed in successfully" })
  @ApiResponse({ status: 401, description: "Invalid credentials" })
  async signIn(
    @Body() dto: SignInDto,
    @Res({ passthrough: true }) res: Response
  ) {
    return this.authService.signIn(dto, res);
  }

  @UseGuards(JwtAuthGuard, AuthGuard("jwt-refresh"))
  @Post("refresh")
  @HttpCode(200)
  @ApiOperation({ summary: "Refresh access token using cookie" })
  @ApiResponse({ status: 200, description: "Token refreshed" })
  @ApiResponse({ status: 401, description: "Invalid or expired refresh token" })
  async refresh(
    @Res({ passthrough: true }) res: Response,
    @GetUser("refreshToken") token: string
  ) {
    return this.authService.refresh(token, res);
  }

  @UseGuards(JwtAuthGuard)
  @Post("logout")
  @HttpCode(200)
  @ApiOperation({ summary: "Logout and clear refresh token" })
  @ApiResponse({ status: 200, description: "Logged out" })
  async logout(
    @GetUser("refreshToken") token: string,
    @Res({ passthrough: true }) res: Response
  ) {
    return this.authService.logout(token, res);
  }
}