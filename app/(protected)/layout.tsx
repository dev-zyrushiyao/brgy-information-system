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

  //check if there is a session or the user role accessing the page is allowed. else, redirect unknown roles/no session back to /login
  if (!session || !allowedRoles.includes(userRole as Role)) redirect("/login");

  return (
    <>
      {
        <div className="flex flex-row">
          {session && <NavBar session={session} />}
          <div className="bg-blue-300 min-h-dvh w-full py-10 pl-40 pr-5 ">
            {children}
          </div>
        </div>
      }
    </>
  );
}
