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

  //session is passed to NavBar Component so it can sign out
  // NavBar Component saves the session as State
  // State is used on every (protected)/page routes to prevent repeated fetching
  // Layout -> Session -> NavBar -> State(Session) -> Page

  return (
    <>
      {
        <div className="flex flex-row">
          <NavBar session={session} />
          <div className="bg-blue-300 min-h-dvh w-full py-10 pl-50 pr-10">
            {children}
          </div>
        </div>
      }
    </>
  );
}
