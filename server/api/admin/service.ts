import { ResidentForm } from "@/app/client-utils/types/form";
import { prisma } from "@/src/prisma/prisma";
import { deletePhoto, uploadPhoto } from "../cloudinary/service";
import { Resident, User } from "@/src/generated/prisma/client";
import { formatToCloudinaryId } from "@/server/server-utils/utils";
import Role from "@/server/server-utils/constants/role";

export async function addResident(
  dto: Omit<ResidentForm, "image">,
  image?: Express.Multer.File | null,
): Promise<boolean> {
  const name = [dto.firstName, dto.middleName, dto.lastName]
    .filter(Boolean)
    .join(" ");

  try {
    //create the resident without the photo
    const resident = await prisma.resident.create({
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
        image: null,
      },
    });

    //if image exist
    //format the id to a cloudinary photo id and upload the image and the custom cloudinary id
    //having a custom cloudinary id to be able to properly target the image to delete and update the photo
    if (image) {
      const cloudinaryPhotoId = formatToCloudinaryId(resident.id);
      const uploadUrl = image
        ? await uploadPhoto(image, cloudinaryPhotoId)
        : null;
      await prisma.resident.update({
        where: { id: resident.id },
        data: { image: uploadUrl },
      });
    }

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
): Promise<boolean> {
  const name = [dto.firstName, dto.middleName, dto.lastName]
    .filter(Boolean)
    .join(" ");

  try {
    const existing = await prisma.resident.findUniqueOrThrow({ where: { id } });

    //if existing record doesn't have image , check the image multipart if a file is attached then upload it. else, use the existing image
    const cloudinaryPhotoId = formatToCloudinaryId(id);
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

export async function deleteResidentById(id: string): Promise<boolean> {
  try {
    await prisma.resident.delete({ where: { id } });

    const cloudinaryPhotoId = formatToCloudinaryId(id);
    const result = await deletePhoto(cloudinaryPhotoId);

    if (!result) {
      console.log("Failed to delete Resident");
      return false;
    }

    return true;
  } catch (e) {
    console.log(e);
    return false;
  }
}

export async function promoteRole(user: User) {
  try {
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        role: user.role === Role.Staff ? Role.Administrator : Role.Staff,
      },
      select: {
        name: true,
        role: true,
      },
    });

    //returns {name , role}
    return updatedUser;
  } catch (e) {
    console.log(e);
    return null;
  }
}

export async function findUserByEmail(email: string): Promise<boolean> {
  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return false;
    }

    return true;
  } catch (e) {
    console.log(e);
    return false;
  }
}
