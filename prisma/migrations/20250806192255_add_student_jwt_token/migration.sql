-- CreateTable
CREATE TABLE "public"."StudentJwtToken" (
    "id" SERIAL NOT NULL,
    "studentId" INTEGER NOT NULL,
    "token" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StudentJwtToken_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "StudentJwtToken_token_key" ON "public"."StudentJwtToken"("token");

-- AddForeignKey
ALTER TABLE "public"."StudentJwtToken" ADD CONSTRAINT "StudentJwtToken_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "public"."Student"("id") ON DELETE CASCADE ON UPDATE CASCADE;
