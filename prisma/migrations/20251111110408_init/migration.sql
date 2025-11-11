-- CreateEnum
CREATE TYPE "Tag" AS ENUM ('Meeting', 'Review', 'Marketing', 'Design project');

-- CreateEnum
CREATE TYPE "Priority" AS ENUM ('High', 'Medium', 'Low', 'None');

-- CreateTable
CREATE TABLE "Task" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "tag" "Tag" NOT NULL,
    "priority" "Priority" NOT NULL,
    "time" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Task_date_time_idx" ON "Task"("date", "time");

-- CreateIndex
CREATE INDEX "Task_tag_idx" ON "Task"("tag");

-- CreateIndex
CREATE INDEX "Task_priority_idx" ON "Task"("priority");
