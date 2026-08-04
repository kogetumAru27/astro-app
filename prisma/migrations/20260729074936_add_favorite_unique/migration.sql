/*
  Warnings:

  - A unique constraint covering the columns `[starName,userId]` on the table `favoritStar` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "favoritStar_starName_userId_key" ON "favoritStar"("starName", "userId");
