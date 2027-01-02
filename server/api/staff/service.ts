import { Resident } from "@/src/generated/prisma/client";

import { prisma } from "@/src/prisma/prisma";

export async function findAllResidents(): Promise<Resident[] | []> {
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

export async function findResidentStatistics() {
  try {
    const totalResidents = await prisma.resident.groupBy({
      by: ["area"],
      _count: {
        _all: true,
      },
    });
    
    return totalResidents;
  } catch (e) {
    console.log(e);
    return [];
  }
}
