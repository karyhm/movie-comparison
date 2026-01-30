/*
  Warnings:

  - You are about to drop the column `createdAt` on the `WatchlistItem` table. All the data in the column will be lost.
  - You are about to drop the column `poster` on the `WatchlistItem` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `WatchlistItem` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `WatchlistItem` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `WatchlistItem` table. All the data in the column will be lost.
  - You are about to drop the column `year` on the `WatchlistItem` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `WatchlistItem` DROP COLUMN `createdAt`,
    DROP COLUMN `poster`,
    DROP COLUMN `title`,
    DROP COLUMN `type`,
    DROP COLUMN `updatedAt`,
    DROP COLUMN `year`,
    ADD COLUMN `dateAdded` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);
