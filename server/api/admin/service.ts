import { ResidentForm } from "@/app/client-utils/types/form";
import { prisma } from "@/src/prisma/prisma";
import { uploadPhoto } from "../cloudinary/service";
import { Resident, User } from "@/src/generated/prisma/client";
import { IoMdReturnLeft } from "react-icons/io";

export async function addResident(
  dto: Omit<ResidentForm, "image">,
  image?: Express.Multer.File | null,
) {
  const name = [dto.firstName, dto.middleName, dto.lastName]
    .filter(Boolean)
    .join(" ");

  try {
    const uploadUrl = image ? await uploadPhoto(image) : null;

    await prisma.resident.create({
      data: {
        name,
        firstName: dto.firstName,
        middleName: dto.middleName,
        lastName: dto.lastName,
        gender: dto.gender,
        address: dto.address,
        area: dto.area,
        contactNumber: dto.contactNumber,
        email: dto.email,
        birthday: dto.birthday,
        image: uploadUrl,
      },
    });

    return true;
  } catch (e) {
    console.log(e);
    return false;
  }
}

export async function findResidentById(
  id: string,
): Promise<Resident | undefined> {
  try {
    const resident = await prisma.resident.findUniqueOrThrow({ where: { id } });

    return resident;
  } catch (e) {
    console.log(e);
    throw new Error(`${e}`);
  }
}

export async function updateResidentRecord(
  id: string,
  dto: Omit<ResidentForm, "image">,
  image?: Express.Multer.File | null,
) {
  const name = [dto.firstName, dto.middleName, dto.lastName]
    .filter(Boolean)
    .join(" ");

  try {
    const existing = await prisma.resident.findUniqueOrThrow({ where: { id } });

    //if existing record doesn't have image , check the image multipart if a file is attached then upload it. else, use the existing image
    const cloudinaryPhotoId = `resident_${id}`;
    const uploadUrl = image
      ? await uploadPhoto(image, cloudinaryPhotoId)
      : existing.image;

    await prisma.resident.update({
      where: { id },
      data: {
        name,
        firstName: dto.firstName,
        middleName: dto.middleName,
        lastName: dto.lastName,
        gender: dto.gender,
        address: dto.address,
        area: dto.area,
        contactNumber: dto.contactNumber,
        email: dto.email,
        birthday: dto.birthday,
        image: uploadUrl,
      },
    });

    return true;
  } catch (e) {
    console.log(e);
    return false;
  }
}

export async function findUserById(id: string): Promise<User | undefined> {
  try {
    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      return;
    }

    return user ?? undefined;
  } catch (e) {
    console.log(e);
  }
}
