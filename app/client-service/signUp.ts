import { domain, port } from "@/server/config/apiDomainPort";
import RegisterDTO from "../client-utils/DTO/registerDTO";
import { RegisterForm } from "../client-utils/types/form";
import { BetterAuthResponse } from "@/server/server-utils/types/response";

export async function userSignUp(
  form: RegisterForm,
): Promise<BetterAuthResponse> {
  //trims the data from the form
  //the user role is default to 'Staff' please check the prisma ORM for more information
  const dto = new RegisterDTO(form);

  //name is a built-in field from BetterAuth
  const name = [dto.firstName, dto.middleName, dto.lastName]
    .filter(Boolean)
    .join(" ");

  const payload = { ...dto, name };

  //built-in BetterAuth Api
  const res = await fetch(`http://${domain}:${port}/api/auth/sign-up/email`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const result = (await res.json()) as BetterAuthResponse;
    return result;
  }

  //This return type is not part of the response of built-in sign-up/email API of Better Auth
  //This is a custom message following the pattern of BetterAuthResponse
  return {
    code: "ACCOUNT_CREATION_SUCCESS",
    message: "Account creation success",
  } as BetterAuthResponse;
}
