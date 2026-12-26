"use client";

import AuthSession from "@/app/client-utils/types/auth-session";

import useAuthStore from "@/app/store/useAuthStore";

function DashboardClient() {
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  return (
    <main>
      <div className="text-2xl">
        <h4>Brgy Cinco - Calamba Scope Area</h4>

        <section className="location p-5 flex flex-row flex-wrap gap-10">
          {Array.from({ length: 20 }, (_, index) => (
            <div key={index} className="bg-white rounded-xl p-5 w-70 h-auto">
              <h6>LOC_PLACEHOLDER</h6>
              <div className="flex flex-col gap-1 p-2">
                <span className="text-6xl">{2000}</span>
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
