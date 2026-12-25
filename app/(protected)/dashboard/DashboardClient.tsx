"use client";

import AuthSession from "@/app/client-utils/types/auth-session";

import useAuthStore from "@/app/store/useAuthStore";

import { useEffect } from "react";

type AuthSessionProp = {
  session: AuthSession;
};

function DashboardClient({ session }: AuthSessionProp) {
  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  useEffect(() => {
    //updates the state and use this to load the user name on the <NavBar/> component
    updateAuthSession(session);
  }, [session]);

  return (
    <main>
      <div className="right-side text-2xl bg-blue-300 w-full min-h-dvh py-10 pl-50 pr-10">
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
