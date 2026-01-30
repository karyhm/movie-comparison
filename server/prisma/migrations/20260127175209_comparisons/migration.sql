/*
  Warnings:

  - You are about to drop the `ComparisonItem` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `ComparisonItem` DROP FOREIGN KEY `ComparisonItem_comparisonId_fkey`;

-- AlterTable
ALTER TABLE `Comparison` ADD COLUMN `imdbIds` JSON NULL,
    ADD COLUMN `movieCount` INTEGER NULL,
    ADD COLUMN `titles` JSON NULL;

-- DropTable
DROP TABLE `ComparisonItem`;
