CREATE TABLE "_ProjectEnvironment" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,
    CONSTRAINT "_ProjectEnvironment_A_fkey" FOREIGN KEY ("A") REFERENCES "projects" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_ProjectEnvironment_B_fkey" FOREIGN KEY ("B") REFERENCES "skills" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE UNIQUE INDEX "_ProjectEnvironment_AB_unique" ON "_ProjectEnvironment"("A", "B");

CREATE INDEX "_ProjectEnvironment_B_index" ON "_ProjectEnvironment"("B");

