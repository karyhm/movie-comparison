/*
  Warnings:

  - Added the required column `updatedAt` to the `WatchlistItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `WatchlistItem` ADD COLUMN `myRating` DOUBLE NULL,
    ADD COLUMN `poster` VARCHAR(191) NULL,
    ADD COLUMN `type` VARCHAR(191) NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    ADD COLUMN `watched` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `year` VARCHAR(191) NULL;
