import {
  Controller,
  Post,
  Body,
  Res,
  HttpCode,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiBody, ApiResponse, ApiOperation } from "@nestjs/swagger";
import { Response } from "express";
import { AuthService } from "./auth.service";
import { SignInDto } from "./dto/signIn-dto";
import { JwtAuthGuard } from "../common/guards/auth.guard";
import { AuthGuard } from "@nestjs/passport";
import { GetUser } from "../common/decorators/getUser.decorator";

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // 👤 USER / TEACHER SIGN-IN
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

  // 🎓 STUDENT SIGN-IN
  @Post("student/sign-in")
  @HttpCode(200)
  @ApiOperation({ summary: "Sign in as student" })
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        uniqueId: { type: "string", example: "student001" },
        password: { type: "string", example: "pass123" },
      },
      required: ["uniqueId", "password"],
    },
  })
  @ApiResponse({ status: 200, description: "Student signed in successfully" })
  @ApiResponse({ status: 401, description: "Invalid student credentials" })
  async signInStudent(
    @Body() body: { uniqueId: string; password: string },
    @Res({ passthrough: true }) res: Response
  ) {
    return this.authService.signInStudent(body, res);
  }

  // 🔄 REFRESH TOKEN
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

  // 🚪 LOGOUT
  @UseGuards(JwtAuthGuard)
  @Post("logout")
  @HttpCode(200)
  @ApiOperation({ summary: "Logout and clear refresh token" })
  @ApiResponse({ status: 200, description: "Logged out successfully" })
  async logout(
    @GetUser("refreshToken") token: string,
    @Res({ passthrough: true }) res: Response
  ) {
    return this.authService.logout(token, res);
  }
}
