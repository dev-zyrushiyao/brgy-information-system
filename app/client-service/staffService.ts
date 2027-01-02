import { domain, port } from "@/server/config/apiDomainPort";
import { Resident } from "@/src/generated/prisma/client";

export async function fetchResidents(): Promise<Resident[] | []> {
  try {
    const res = await fetch(
      `http://${domain}:${port}/api/staff/view/residents`,
      {
        headers: { "Content-Type": "application/json" },
        method: "GET",
        credentials: "include",
      },
    );

    if (!res.ok) return [];

    const residents = (await res.json()) as Resident[] | [];
    return residents;
  } catch (e) {
    console.log(e);
    return [];
  }
}

export async function fetchResidentStatistics() {
  try {
    const res = await fetch(
      `http://${domain}:${port}/api/staff/view/resident-statistics`,
      {
        headers: { "Content-Type": "application/json" },
        method: "GET",
        credentials: "include",
      },
    );

    if (!res.ok) return [];

    const statistics = await res.json();
    return statistics;
  } catch (e) {
    console.log(e);
    return [];
  }
}
