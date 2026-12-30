import { getServerSession } from "@/app/client-service/serverSession";
import Role from "@/server/server-utils/constants/role";

import { redirect } from "next/navigation";
import { Suspense } from "react";
import ResidentUpdateForm from "./ResidentUpdateForm";

type RouteParams = Promise<{ id: string }>;

export async function GuardedForm({ params }: { params: RouteParams }) {
  const { id } = await params;

  const session = await getServerSession();
  if (session?.user?.role !== Role.Administrator) redirect("/dashboard");

  return <ResidentUpdateForm id={id} />;
}

export default async function UpdateResident({
  params,
}: {
  params: RouteParams;
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GuardedForm params={params} />
    </Suspense>
  );
}
