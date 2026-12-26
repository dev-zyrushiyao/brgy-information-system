/*
  Warnings:

  - Added the required column `name` to the `resident` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "resident" ADD COLUMN     "name" TEXT NOT NULL;
