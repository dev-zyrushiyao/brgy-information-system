"use server";

import { domain, port } from "@/server/config/apiDomainPort";
import {
  AuthResponse,
  LoginResponse,
} from "@/server/server-utils/types/response";
import LoginDTO from "../client-utils/DTO/loginDTO";
import { LoginForm } from "../client-utils/types/form";

/**
 * @deprecated discontinued service, please use BetterAuth Built-in sign-in API
 */
export async function userLogin(
  formData: FormData,
): Promise<string | AuthResponse> {
  const email = formData.get("email");
  const password = formData.get("password");

  const dto = new LoginDTO({ email, password } as LoginForm);

  const res = await fetch(`http://${domain}:${port}/api/user/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify(dto),
  });

  if (!res.ok) {
    const data = (await res.json()) as LoginResponse;
    console.log("not ok");
    return data.message;
  }

  const authUser = (await res.json()) as AuthResponse;
  return authUser;
}
