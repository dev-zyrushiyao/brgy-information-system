"use client";

import { fetchResidentStatistics } from "@/app/client-service/staffService";
import Area from "@/app/client-utils/constants/area";
import AuthSession from "@/app/client-utils/types/auth-session";

import useAuthStore from "@/app/store/useAuthStore";
import { Resident } from "@/src/generated/prisma/browser";
import { use, useEffect, useState } from "react";

type AreaStat = {
  area: Area;
  _count: { _all: number };
};

function DashboardClient() {
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);
  const [residents, setResidents] = useState<AreaStat[] | []>([]);

  useEffect(() => {
    async function getResidents() {
      const residents = await fetchResidentStatistics();
      setResidents(residents);
    }
    getResidents();
  }, []);

  return (
    <main>
      <div className="text-2xl">
        <h4>Brgy Cinco - Calamba Scope Area</h4>

        <section className="location p-5 flex flex-row flex-wrap gap-10">
          {residents.map((resident, index) => (
            <div key={index} className="bg-white rounded-xl p-5 w-70 h-auto">
              <h6>{resident.area}</h6>
              <div className="flex flex-col gap-1 p-2">
                <span className="text-6xl">
                  {(resident._count._all ?? 0).toLocaleString("en-US")}
                </span>
                <span className="text-xl">Residents</span>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

export default DashboardClient;
