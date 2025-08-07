import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function generateUniqueUserId(): Promise<string> {
  let uniqueId: string;
  let exists = true;

  do {
    const randomNumber: number = Math.floor(1000 + Math.random() * 900000);
    uniqueId = String(randomNumber);

    const user = await prisma.user.findUnique({ where: { uniqueId } });
    const teacher = await prisma.teacher.findUnique({ where: { uniqueId } });
    const student = await prisma.student.findUnique({ where: { uniqueId } });

    exists = !!(user || teacher || student);
  } while (exists);

  return uniqueId;
}
