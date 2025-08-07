import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { JwtPayload } from "../../tokens/tokens.service";

export const GetUserId = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): number => {
    const request = ctx.switchToHttp().getRequest();
    const user: JwtPayload = request.user;
    return user.sub;
  }
);
