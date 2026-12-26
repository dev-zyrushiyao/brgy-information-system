import DashboardClient from "./DashboardClient";
import { Suspense } from "react";

async function DashboardSession() {
  return <DashboardClient />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div>Loading......</div>}>
      <DashboardSession />
    </Suspense>
  );
}
