import { cookies } from "next/headers";
import { domain, port } from "@/server/config/apiDomainPort";
import AuthSession from "../client-utils/types/auth-session";

export async function getServerSession(): Promise<AuthSession | null> {
  const cookieHeader = (await cookies()).toString();
  if (!cookieHeader) return null;

  const res = await fetch(`http://${domain}:${port}/api/auth/get-session`, {
    headers: { cookie: cookieHeader },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = (await res.json()) as AuthSession;

  // console.log(data.user?.name);
  // console.log(cookieHeader);
  // console.log("get-session:", res.status, data);
  return data ?? null;
}
