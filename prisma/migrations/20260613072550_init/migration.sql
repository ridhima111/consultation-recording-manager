-- CreateTable
CREATE TABLE "Recording" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "consultantName" TEXT NOT NULL,
    "clientName" TEXT NOT NULL,
    "date" DATETIME NOT NULL,
    "duration" INTEGER NOT NULL,
    "notes" TEXT NOT NULL,
    "audioUrl" TEXT,
    "aiSummary" TEXT,
    "actionItems" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "Recording_title_idx" ON "Recording"("title");

-- CreateIndex
CREATE INDEX "Recording_consultantName_idx" ON "Recording"("consultantName");

-- CreateIndex
CREATE INDEX "Recording_clientName_idx" ON "Recording"("clientName");
