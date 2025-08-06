import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function generateUniqueUserId(): Promise<string> {
  let uniqueId: string;
  let exists = true;

  do {
    uniqueId = String(Math.floor(1000 + Math.random() * 900000));
    const found = await prisma.user.findUnique({ where: { uniqueId } });
    exists = !!found;
  } while (exists);

  return uniqueId;
}
