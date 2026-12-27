import residentDTO from "@/app/client-utils/DTO/residentDTO";
import { ResidentForm } from "@/app/client-utils/types/form";

import { Request, Response } from "express";
import { addResident } from "./service";
import { FormResponse } from "@/server/server-utils/types/response";
import { HttpStatus } from "@/server/server-utils/constants/httpStatus";

export async function createResident(req: Request, res: Response) {
  try {
    const residentForm = (req.body ?? {}) as Omit<ResidentForm, "image">;
    const file = req.file as Express.Multer.File;

    //DTO handles trimming and nulling values
    const dto = new residentDTO(residentForm);
    const image = req.file?.buffer ? file : null;

    const result = await addResident(dto, image);

    if (!result) {
      //result: false
      return res.status(HttpStatus.BAD_REQUEST).json({
        status: false,
        message: "Failed to save resident",
      } as FormResponse);
    }

    //result:true
    return res.status(HttpStatus.CREATED).json({
      status: true,
      message: "Resident information saved!",
    } as FormResponse);
  } catch (e) {
    console.error(e);
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      status: false,
      message: "Server error while saving resident",
    } as FormResponse);
  }
}
