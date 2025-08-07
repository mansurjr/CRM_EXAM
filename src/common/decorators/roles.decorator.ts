import { SetMetadata } from "@nestjs/common";

export enum Role {
  ADMIN = "ADMIN",
  ADMINISTRATION = "ADMINISTRATION",
  OPERATOR = "OPERATOR",
  MARKETING = "MARKETING",
  SUPERADMIN = "SUPERADMIN",
  STUDENT = "STUDENT",
  SUPPORT_TEACHER = "SUPPORT_TEACHER",
  TEACHER = "TEACHER",
}

export const ROLES_KEY = "roles";
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
