import type { Request, Response } from "express";
import { HttpStatus } from "../utils/httpStatus";
import { RegistrationResponse } from "../utils/response";

export function register(req: Request, res: Response) {
  const { name, email, password } = req.body ?? {};

  if (!name || !email || !password) {
    res
      .status(HttpStatus.BAD_REQUEST)
      .json({ error: "Name, email, and password are required." });
    return;
  }

  const payload = {
    message: "Account creation success!!",
  } as RegistrationResponse;

  res.status(HttpStatus.CREATED).json(payload);
}
