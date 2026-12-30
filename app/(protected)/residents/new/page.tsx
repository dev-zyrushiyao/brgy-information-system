import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "@/app/client-service/serverSession";
import ResidentFormClient from "./ResidentFormClient";
import Role from "@/server/server-utils/constants/role";

async function GuardedForm() {
  const session = await getServerSession();
  if (session?.user?.role !== Role.Administrator) redirect("/dashboard");

  return <ResidentFormClient />;
}

export default function NewResidentPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GuardedForm />
    </Suspense>
  );
}
