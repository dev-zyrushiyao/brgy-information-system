import { getServerSession } from "@/app/client-service/serverSession";
import Role from "@/server/server-utils/constants/role";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import AssignClient from "./AssignClient";

async function GuardForm() {
  const session = await getServerSession();
  if (session?.user?.role !== Role.Administrator) redirect("/dashboard");

  return <AssignClient />;
}

export default function AssignPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GuardForm />
    </Suspense>
  );
}
