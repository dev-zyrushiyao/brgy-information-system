import { domain, port } from "@/server/config/apiDomainPort";
import { BetterAuthResponse } from "@/server/server-utils/types/response";
import LoginDTO from "../client-utils/DTO/loginDTO";
import { LoginForm } from "../client-utils/types/form";

export async function userSignIn(
  formData: FormData,
): Promise<BetterAuthResponse> {
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString().trim();

  const loginForm = { email, password } as LoginForm;

  const dto = new LoginDTO(loginForm);

  //return if email or password is not present
  //skips posting it to API
  if (!email || !password) {
    return {
      message: "Invalid login credentials",
      code: "INVALID_LOGIN_CREDENTIALS",
    } as BetterAuthResponse;
  }

  //built-in BetterAuth Api
  const res = await fetch(`http://${domain}:${port}/api/auth/sign-in/email`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(dto),
  });

  if (!res.ok) {
    const result = (await res.json()) as BetterAuthResponse;
    return result;
  }

  return {
    message: "Login Success",
    code: "LOGIN_SUCCESS",
  } as BetterAuthResponse;
}
