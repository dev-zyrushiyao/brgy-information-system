import { getServerSession } from "@/app/client-service/serverSession";
import Role from "@/server/server-utils/constants/role";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import RegistrationClient from "./RegistrationClient";

export async function GuardedPage() {
  const session = await getServerSession();

  if (!session) {
    return <div>Access Denied</div>;
  }

  if (session.user?.role !== Role.Administrator) {
    redirect("/dashboard");
  }

  return <RegistrationClient />;
}

export default function BisRegistrationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GuardedPage />
    </Suspense>
  );
}
