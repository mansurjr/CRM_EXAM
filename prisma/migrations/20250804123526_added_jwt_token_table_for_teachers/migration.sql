-- CreateTable
CREATE TABLE "public"."TeacherJwtToken" (
    "id" SERIAL NOT NULL,
    "teacherId" INTEGER NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TeacherJwtToken_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TeacherJwtToken_token_key" ON "public"."TeacherJwtToken"("token");

-- AddForeignKey
ALTER TABLE "public"."TeacherJwtToken" ADD CONSTRAINT "TeacherJwtToken_teacherId_fkey" FOREIGN KEY ("teacherId") REFERENCES "public"."Teacher"("id") ON DELETE CASCADE ON UPDATE CASCADE;
