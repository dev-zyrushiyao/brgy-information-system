import { cookies } from "next/headers";
import { domain, port } from "@/server/apiConfig";

export async function getServerSession() {
  const cookieHeader = (await cookies()).toString();
  if (!cookieHeader) return null;

  const res = await fetch(`http://${domain}:${port}/api/auth/get-session`, {
    headers: { cookie: cookieHeader },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = await res.json();

  // console.log(data);
  // console.log(cookieHeader);
  // console.log("get-session:", res.status, data);
  return data?.session ?? null;
}
