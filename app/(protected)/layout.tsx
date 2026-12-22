import { redirect } from "next/navigation";
import { getServerSession } from "../client-service/authServer";

export const instant = false;

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession();
  if (!session) redirect("/login");

  return <>{children}</>;
}
