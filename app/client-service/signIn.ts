import { domain } from "@/server/apiConfig";
import { LoginResponse } from "@/server/server-utils/types/response";

export async function userSignIn(formData: FormData): Promise<LoginResponse> {
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString().trim();

  if (!email || !password) {
    return {
      message: "Email and password are required",
      status: "failed",
    } as LoginResponse;
  }

  const res = await fetch(`${domain}/api/auth/sign-in/email`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const failed: LoginResponse = {
      message: err.message ?? "Invalid credentials",
      status: "failed",
    };
    return failed;
  }

  return {
    message: "Signed in",
    status: "success",
  } as LoginResponse;
}
