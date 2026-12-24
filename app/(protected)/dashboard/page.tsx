import { getServerSession } from "@/app/client-service/serverSession";
import DashboardClient from "./DashboardClient";
import { Suspense } from "react";

async function DashboardSession() {
  const session = await getServerSession();
  if (!session) return null;
  return <DashboardClient session={session} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div>Loading......</div>}>
      <DashboardSession />
    </Suspense>
  );
}
