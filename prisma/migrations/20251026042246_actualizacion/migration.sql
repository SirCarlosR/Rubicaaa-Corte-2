/*
  Warnings:

  - You are about to drop the column `fechaPago` on the `Plataformas` table. All the data in the column will be lost.
  - Added the required column `fechaPago` to the `MisPlataformas` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "MisPlataformas" ADD COLUMN     "fechaPago" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Plataformas" DROP COLUMN "fechaPago";
