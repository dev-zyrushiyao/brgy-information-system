import type { Request, Response } from "express";
import { HttpStatus } from "../../server-utils/constants/httpStatus";
import {
  LoginResponse,
  RegistrationResponse,
} from "../../server-utils/types/response";

import { createUser, findUserByEmail, loginUser } from "./service";
import { LoginForm, RegisterForm } from "@/app/client-utils/types/form";
import RegisterDTO from "@/app/client-utils/DTO/registerDTO";
import LoginDTO from "@/app/client-utils/DTO/loginDTO";

/** @deprecated Please use the built-in sign-up API from BetterAuth (app\client-service\signUp.ts)*/
//function used for the traditional CRUD , registration
export async function register(req: Request, res: Response) {
  //JSON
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

  //converts the fetched data as RegisterForm to RegisterDTO
  const dto = new RegisterDTO(data as RegisterDTO);

  //check if email already exist in the database
  const userExist = await findUserByEmail(dto.email);

  if (!userExist) {
    //create user to Database
    await createUser(dto);

    const payload = {
      status: "success",
      message: "Account creation success!!",
    } as RegistrationResponse;
    res.status(HttpStatus.CREATED).json(payload);
  } else {
    const payload = {
      status: "failed",
      message: "Registration failed",
    } as RegistrationResponse;
    res.status(HttpStatus.CONFLICT).json(payload);
  }
}

export async function login(req: Request, res: Response) {
  const loginDTO = req.body as LoginDTO;
  const user = await findUserByEmail(loginDTO.email);

  const loginSuccess = await loginUser(loginDTO, user);

  if (!loginSuccess || !user) {
    return res.status(HttpStatus.UNAUTHORIZED).json({
      message: "Invalid credentials",
      status: "failed",
    } satisfies LoginResponse);
  }

  //for LocalStorage - JWT (placeholder)
  // const authUser: AuthUser = {
  //   email: user.email,
  //   firstName: user.firstName,
  //   middleName: user.middleName ?? null,
  //   lastName: user.lastName,
  //   role: user.role,
  //   token: "aaaaaaa",
  // };

  // return res.status(HttpStatus.OK).json(authUser);
}
