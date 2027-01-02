import residentDTO from "@/app/client-utils/DTO/residentDTO";
import { ResidentForm } from "@/app/client-utils/types/form";

import { Request, Response } from "express";
import {
  addResident,
  deleteResidentById,
  findResidentById,
  findUserByEmail,
  findUserById,
  promoteRole,
  updateResidentRecord,
} from "./service";
import { FormResponse } from "@/server/server-utils/types/response";
import { HttpStatus } from "@/server/server-utils/constants/httpStatus";

const allowedTypes: string[] = ["image/jpeg", "image/png"];

export async function createResident(req: Request, res: Response) {
  const residentForm = (req.body ?? {}) as Omit<ResidentForm, "image">;
  const file = req.file as Express.Multer.File;

  try {
    if (file && !allowedTypes.includes(file.mimetype)) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        status: false,
        message: "Unsupported file type",
      } as FormResponse);
    }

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

export async function getResidentById(req: Request, res: Response) {
  try {
    const id = typeof req.params.id === "string" ? req.params.id : "";
    const resident = await findResidentById(id);

    if (!resident) {
      return res
        .status(HttpStatus.NOT_FOUND)
        .json({ message: "Resident Record not found" });
    }

    return res.status(HttpStatus.OK).json(resident);
  } catch (e) {
    return res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json({ message: `${e}: Failed to fetch resident record` });
  }
}

export async function updateResident(req: Request, res: Response) {
  const residentForm = (req.body ?? {}) as Omit<ResidentForm, "image">;
  const file = req.file as Express.Multer.File;
  const id = typeof req.params.id === "string" ? req.params.id : "";

  try {
    if (file && !allowedTypes.includes(file.mimetype)) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        status: false,
        message: "Unsupported file",
      } as FormResponse);
    }

    //DTO handles trimming and nulling values
    const dto = new residentDTO(residentForm);
    const image = req.file?.buffer ? file : null;

    const result = await updateResidentRecord(id, dto, image);

    if (!result) {
      //result: false
      return res.status(HttpStatus.BAD_REQUEST).json({
        status: false,
        message: "Failed to update resident",
      } as FormResponse);
    }

    //result:true
    return res.status(HttpStatus.CREATED).json({
      status: true,
      message: "Resident information successfully updated!",
    } as FormResponse);
  } catch (e) {
    console.error(e);
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      status: false,
      message: "Server error while updating resident",
    } as FormResponse);
  }
}

export async function fetchUser(req: Request, res: Response) {
  try {
    const id = typeof req.params.id === "string" ? req.params.id.trim() : "";
    const user = await findUserById(id);

    if (!user) {
      return res
        .status(HttpStatus.NOT_FOUND)
        .json({ message: "User is not found" });
    }

    return res.status(HttpStatus.OK).json(user);
  } catch (e) {
    console.log(e);
    return res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json({ message: "Failed to fetch the user" });
  }
}

export async function removeResident(req: Request, res: Response) {
  try {
    const id = typeof req.params.id === "string" ? req.params.id.trim() : "";
    const deleted = await deleteResidentById(id);

    if (!deleted) {
      return res
        .status(HttpStatus.BAD_REQUEST)
        .json({ status: false, message: "Failed to delete resident record" });
    }

    return res.status(HttpStatus.OK).json({
      status: true,
      message: "Resident record is successfully deleted",
    });
  } catch (e) {
    console.log(e);
    return res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json({ status: false, message: "Unable to perform delete" });
  }
}

export async function promoteUser(req: Request, res: Response) {
  try {
    const id = typeof req.params.id === "string" ? req.params.id.trim() : "";
    const targetUser = await findUserById(id);

    if (!targetUser) {
      return res.status(HttpStatus.NOT_FOUND).json({
        status: false,
        message: `Unable to find user records of id: ${id}`,
      });
    }

    const promotedUser = await promoteRole(targetUser);

    if (!promotedUser) {
      return res.status(HttpStatus.NOT_FOUND).json({
        status: false,
        message: `Failed to update the user with the id: ${id}`,
      });
    }

    return res.status(HttpStatus.OK).json({
      status: true,
      message: `User: ${promotedUser.name} role has been updated to ${promotedUser.role}`,
    });
  } catch (e) {
    console.log(e);
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      status: false,
      message: `Failed to perform role update`,
    });
  }
}

export async function fetchUserByEmail(req: Request, res: Response) {
  try {
    const email =
      typeof req.params.email === "string"
        ? req.params.email.trim().toLowerCase()
        : "";

    //if email is empty, return bad request
    if (!email) {
      return res.status(HttpStatus.BAD_REQUEST).json({
        status: false,
        message: `Email is required`,
      });
    }

    //check if email exist in the database
    const userExist = await findUserByEmail(email);

    //if email does not exist, return valid email
    if (!userExist) {
      return res.status(HttpStatus.NOT_FOUND).json({
        status: false,
        message: `Valid email`,
      });
    }

    //if email exist, return invalid email
    return res.status(HttpStatus.OK).json({
      status: true,
      message: `Invalid email`,
    });
  } catch (e) {
    console.log(e);
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      status: false,
      message: `Failed to fetch user by email`,
    });
  }
}
