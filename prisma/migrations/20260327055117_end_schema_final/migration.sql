/*
  Warnings:

  - You are about to drop the column `formId` on the `certificate` table. All the data in the column will be lost.
  - You are about to drop the column `correctAnswer` on the `field` table. All the data in the column will be lost.
  - You are about to drop the column `marks` on the `field` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `fieldHeader` table. All the data in the column will be lost.
  - You are about to drop the column `isQuiz` on the `form` table. All the data in the column will be lost.
  - You are about to drop the column `passPercentage` on the `form` table. All the data in the column will be lost.
  - You are about to drop the column `timeLimit` on the `form` table. All the data in the column will be lost.
  - You are about to drop the column `formId` on the `quizAttempt` table. All the data in the column will be lost.
  - You are about to drop the column `attemptId` on the `submissionAnswer` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `submissionAnswer` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId,quizId]` on the table `certificate` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `quizId` to the `certificate` table without a default value. This is not possible if the table is not empty.
  - Added the required column `quizId` to the `quizAttempt` table without a default value. This is not possible if the table is not empty.
  - Added the required column `submissionId` to the `submissionAnswer` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "certificate" DROP CONSTRAINT "certificate_formId_fkey";

-- DropForeignKey
ALTER TABLE "quizAttempt" DROP CONSTRAINT "quizAttempt_formId_fkey";

-- DropForeignKey
ALTER TABLE "submissionAnswer" DROP CONSTRAINT "submissionAnswer_attemptId_fkey";

-- DropIndex
DROP INDEX "certificate_userId_formId_key";

-- DropIndex
DROP INDEX "form_isActive_idx";

-- DropIndex
DROP INDEX "quizAttempt_userId_formId_idx";

-- DropIndex
DROP INDEX "submissionAnswer_attemptId_idx";

-- AlterTable
ALTER TABLE "certificate" DROP COLUMN "formId",
ADD COLUMN     "quizId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "field" DROP COLUMN "correctAnswer",
DROP COLUMN "marks";

-- AlterTable
ALTER TABLE "fieldHeader" DROP COLUMN "createdAt";

-- AlterTable
ALTER TABLE "form" DROP COLUMN "isQuiz",
DROP COLUMN "passPercentage",
DROP COLUMN "timeLimit";

-- AlterTable
ALTER TABLE "quizAttempt" DROP COLUMN "formId",
ADD COLUMN     "percentage" DOUBLE PRECISION,
ADD COLUMN     "quizId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "submissionAnswer" DROP COLUMN "attemptId",
DROP COLUMN "createdAt",
ADD COLUMN     "submissionId" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "submission" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "formId" TEXT NOT NULL,
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "submission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quiz" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "formId" TEXT,
    "passPercentage" DOUBLE PRECISION NOT NULL,
    "timeLimit" INTEGER NOT NULL DEFAULT 60,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "quiz_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "question" (
    "id" TEXT NOT NULL,
    "quizId" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "options" JSONB NOT NULL,
    "correctAnswer" TEXT NOT NULL,
    "marks" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "question_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "answer" (
    "id" TEXT NOT NULL,
    "attemptId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "answer_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "submission_userId_idx" ON "submission"("userId");

-- CreateIndex
CREATE INDEX "submission_formId_idx" ON "submission"("formId");

-- CreateIndex
CREATE INDEX "quiz_formId_idx" ON "quiz"("formId");

-- CreateIndex
CREATE INDEX "question_quizId_idx" ON "question"("quizId");

-- CreateIndex
CREATE INDEX "answer_attemptId_idx" ON "answer"("attemptId");

-- CreateIndex
CREATE INDEX "answer_questionId_idx" ON "answer"("questionId");

-- CreateIndex
CREATE UNIQUE INDEX "certificate_userId_quizId_key" ON "certificate"("userId", "quizId");

-- CreateIndex
CREATE INDEX "loginAudit_userId_idx" ON "loginAudit"("userId");

-- CreateIndex
CREATE INDEX "quizAttempt_userId_quizId_idx" ON "quizAttempt"("userId", "quizId");

-- CreateIndex
CREATE INDEX "session_userId_idx" ON "session"("userId");

-- CreateIndex
CREATE INDEX "submissionAnswer_submissionId_idx" ON "submissionAnswer"("submissionId");

-- AddForeignKey
ALTER TABLE "submission" ADD CONSTRAINT "submission_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "submission" ADD CONSTRAINT "submission_formId_fkey" FOREIGN KEY ("formId") REFERENCES "form"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "submissionAnswer" ADD CONSTRAINT "submissionAnswer_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "submission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz" ADD CONSTRAINT "quiz_formId_fkey" FOREIGN KEY ("formId") REFERENCES "form"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "question" ADD CONSTRAINT "question_quizId_fkey" FOREIGN KEY ("quizId") REFERENCES "quiz"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quizAttempt" ADD CONSTRAINT "quizAttempt_quizId_fkey" FOREIGN KEY ("quizId") REFERENCES "quiz"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "answer" ADD CONSTRAINT "answer_attemptId_fkey" FOREIGN KEY ("attemptId") REFERENCES "quizAttempt"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "answer" ADD CONSTRAINT "answer_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "question"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "certificate" ADD CONSTRAINT "certificate_quizId_fkey" FOREIGN KEY ("quizId") REFERENCES "quiz"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
