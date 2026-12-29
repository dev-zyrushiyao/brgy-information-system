import { Resident } from "@/src/generated/prisma/client";
import { getAllResidents } from "./service";
import { Request, Response } from "express";
import { HttpStatus } from "@/server/server-utils/constants/httpStatus";

export async function viewAllResident(req: Request, res: Response) {
  try {
    const residents: Resident[] | [] = await getAllResidents();

    return res.status(HttpStatus.OK).json(residents);
  } catch (e) {
    console.log(e);
  }
}
