import { Resident } from "@/src/generated/prisma/client";

import { prisma } from "@/src/prisma/prisma";

export async function getAllResidents(): Promise<Resident[] | []> {
  try {
    const residents = await prisma.resident.findMany({
      orderBy: [{ lastName: "asc" }],
    });

    //Resident Type is defined by client.ts from Prisma
    return residents as Resident[];
  } catch (e) {
    console.log(e);
    return [];
  }
}
