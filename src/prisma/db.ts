import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./contract.d.js";
import contractJson from "./contract.json" with { type: "json" };

export const contract = contractFromJson<Contract>(contractJson);

//prisma version 8 - Please do not execute.. use prisma 7 to be compatible with Better Auth
//npx prisma contract emit
//npx prisma db init (Execute this on first time)
//npx prisma migration plan --name *changes*
//npx prisma db migrate
//To update: for version 8 execute emit command first then npx prisma db update without creating a migrate file


//prisma version 7
// npx prisma migrate dev --name *changes*
// npx prisma generate
export const db = postgres({
  contract,
  url: process.env["DATABASE_URL"]!,
});
