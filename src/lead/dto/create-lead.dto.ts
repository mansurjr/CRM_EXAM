import { IsString, IsOptional, IsInt } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateLeadDto {
  @ApiProperty({ example: "Ali Valiyev" })
  @IsString()
  fullName: string;

  @ApiProperty({ example: "+998901234567" })
  @IsString()
  phone: string;

  @ApiProperty({ example: "Instagram" })
  @IsString()
  source: string;

  @ApiProperty({ example: "pending" })
  @IsString()
  status: string;

  @ApiProperty({ example: "Interested in evening classes", required: false })
  @IsOptional()
  @IsString()
  comment?: string;

  @ApiProperty({ example: 1, required: false })
  @IsOptional()
  @IsInt()
  groupId?: number;
}
