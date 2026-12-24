// app/page.tsx
import { redirect } from "next/navigation";
import { getServerSession } from "./client-service/serverSession";

// HomePage is a server component [route as "/"] redirect to login or dashboard if there is existing session
export default async function HomePage() {
  const session = await getServerSession();
  redirect(session ? "/dashboard" : "/login");
}
