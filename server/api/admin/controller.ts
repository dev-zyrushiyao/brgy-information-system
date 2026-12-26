import residentDTO from "@/app/client-utils/DTO/residentDTO";
import { ResidentForm } from "@/app/client-utils/types/form";
import { HttpStatus } from "@/server/server-utils/constants/httpStatus";
import { FormResponse } from "@/server/server-utils/types/response";
import { Request, Response } from "express";
import { addResident } from "./service";

export async function createResident(req: Request, res: Response) {
  const residentForm = (req.body ?? {}) as Omit<ResidentForm, "image">;
  const imageFile = req.file as Express.Multer.File;

  //handles trimming and nulling values
  const dto = new residentDTO(residentForm);
  const imageBuffer = req.file?.buffer ? imageFile : null;

  addResident(dto, imageBuffer);
}
