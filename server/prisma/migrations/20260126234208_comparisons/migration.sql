-- CreateTable
CREATE TABLE `Comparison` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ComparisonItem` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `comparisonId` INTEGER NOT NULL,
    `imdbId` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `year` VARCHAR(191) NULL,
    `type` VARCHAR(191) NULL,
    `poster` VARCHAR(191) NULL,

    INDEX `ComparisonItem_comparisonId_idx`(`comparisonId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ComparisonItem` ADD CONSTRAINT `ComparisonItem_comparisonId_fkey` FOREIGN KEY (`comparisonId`) REFERENCES `Comparison`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
