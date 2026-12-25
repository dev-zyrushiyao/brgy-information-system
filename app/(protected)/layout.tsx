import { redirect } from "next/navigation";
import { getServerSession } from "../client-service/serverSession";
import NavBar from "../components/NavBar";

export const instant = false;

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  //checks session to all /app/(protected)/* Routes
  const session = await getServerSession();
  if (!session) redirect("/login");

  return (
    <>
      {
        <div className="flex flex-row min-h-dvh">
          <NavBar />
          {children}
        </div>
      }
    </>
  );
}
