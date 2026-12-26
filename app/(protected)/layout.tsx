import { redirect } from "next/navigation";
import { getServerSession } from "../client-service/serverSession";
import NavBar from "../components/NavBar";
import Role from "@/server/server-utils/constants/role";

//pre-written code
export const instant = false;

const allowedRoles: Role[] = [Role.Administrator, Role.Staff];

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  //checks session to all /app/(protected)/* Routes
  const session = await getServerSession();
  const userRole = session?.user?.role;
  if (!session || !allowedRoles.includes(userRole as Role)) redirect("/login");

  //session is passed to NavBar Component so it can sign out
  // NavBar Component saves the session as State
  // State is used on every (protected)/page routes to prevent repeated fetching
  // Layout -> Session -> NavBar -> State(Session) -> Page

  return (
    <>
      {
        <div className="flex flex-row">
          <NavBar session={session} />
          <div className="bg-blue-300 min-h-dvh w-full py-10 pl-40 pr-5">
            {children}
          </div>
        </div>
      }
    </>
  );
}
