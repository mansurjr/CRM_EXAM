import { IsString, IsNotEmpty } from "class-validator";

export class SignInDto {
  @IsString()
  @IsNotEmpty()
  uniqueId: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  type: "user" | "teacher";
}