"use client";

import { userSignOut } from "@/app/client-service/signOut";
import AuthSession from "@/app/client-utils/types/auth-session";
import PrimaryButton from "@/app/components/PrimaryButton";
import useAuthStore from "@/app/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type AuthSessionProp = {
  session: AuthSession;
};

function DashboardClient({ session }: AuthSessionProp) {
  const router = useRouter();

  const authSession = useAuthStore((store) => store.authSession);
  const updateAuthSession = useAuthStore((store) => store.updateAuthSession);

  useEffect(() => {
    updateAuthSession(session);
  }, [session]);

  async function handleSignOut() {
    userSignOut();

    router.replace("/login");
    router.refresh();
  }

  return (
    <main>
      <div className="bg-blue-200 w-100 h-dvh flex flex-col p-5">
        <div className="h-full bg-amber-200">
          {authSession && <h4>{authSession.user?.name}</h4>}
        </div>
        <div className="flex flex-row justify-center">
          <PrimaryButton
            type="button"
            label="Sign out"
            onClick={handleSignOut}
          />
        </div>
      </div>
    </main>
  );
}

export default DashboardClient;
