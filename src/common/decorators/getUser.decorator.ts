import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { JwtPayload } from "../../tokens/tokens.service";

type AllowedUserKeys = keyof JwtPayload | "refreshToken";

export const GetUser = createParamDecorator(
  (data: AllowedUserKeys | undefined, ctx: ExecutionContext): any => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    if (data) {
      return user?.[data];
    }

    return user;
  }
);