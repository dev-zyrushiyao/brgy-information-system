import type { Request, Response } from "express";
import { HttpStatus } from "../server-utils/httpStatus";
import { RegistrationResponse } from "../server-utils/response";
import { RegisterForm } from "@/app/form/registerForm";
import { createUser } from "./service";

export async function register(req: Request, res: Response) {
  const data = (req.body ?? {}) as Partial<RegisterForm>;

  //checker - skips middle name as its an optional field
  const REQUIRED_FIELDS = [
    "firstName",
    "lastName",
    "gender",
    "email",
    "password",
  ] as const;

  for (const field of REQUIRED_FIELDS) {
    const value = data[field];
    if (typeof value !== "string" || !value.trim()) {
      const payload = {
        status: "failed",
        message: `${field} is required`,
      } as RegistrationResponse;

      res.status(HttpStatus.BAD_REQUEST).json(payload);
      return;
    }
  }

  //create user to Database
  await createUser(data as RegisterForm);
  const payload = {
    status: "passed",
    message: "Account creation success!!",
  } as RegistrationResponse;
  res.status(HttpStatus.CREATED).json(payload);
}
