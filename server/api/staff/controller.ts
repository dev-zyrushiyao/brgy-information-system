import { Resident } from "@/src/generated/prisma/client";
import { findAllResidents, findResidentStatistics } from "./service";
import { Request, Response } from "express";
import { HttpStatus } from "@/server/server-utils/constants/httpStatus";

export async function getAllResidents(req: Request, res: Response) {
  try {
    const residents: Resident[] | [] = await findAllResidents();

    return res.status(HttpStatus.OK).json(residents);
  } catch (e) {
    console.log(e);
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      status: false,
      message: "Server error while fetching residents",
    });
  }
}

export async function getResidentStatistics(req: Request, res: Response) {
  try {
    const statistics = await findResidentStatistics();

    return res.status(HttpStatus.OK).json(statistics);
  } catch (e) {
    console.log(e);
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      status: false,
      message: "Server error while fetching resident statistics",
    });
  }
}
