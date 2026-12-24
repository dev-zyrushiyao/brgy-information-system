import { domain, port } from "@/server/apiConfig";

export async function userSignOut() {

  //built-in BetterAuth Api
  const res = await fetch(`http://${domain}:${port}/api/auth/sign-out`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
  });

  if (!res.ok) {
    const result = await res.json();
    console.log(result);
  }
}
