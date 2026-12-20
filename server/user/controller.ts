import type { Request, Response } from "express";
import { HttpStatus } from "../server-utils/constants/httpStatus";
import {
  LoginResponse,
  RegistrationResponse,
} from "../server-utils/types/response";

import { createUser, loginUser } from "./service";
import { LoginForm, RegisterForm } from "@/app/client-utils/types/DTO";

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

  //checker if the frontend form validation fail
  //checks if the required fields have user input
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

  //trim all input - prewritten code
  const input = Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim() : value,
    ]),
  ) as RegisterForm;

  //create user to Database
  await createUser(input as RegisterForm);
  const payload = {
    status: "passed",
    message: "Account creation success!!",
  } as RegistrationResponse;
  res.status(HttpStatus.CREATED).json(payload);
}

export async function login(req: Request, res: Response) {
  const loginDTO = req.body as LoginForm;

  await loginUser(loginDTO);
}
