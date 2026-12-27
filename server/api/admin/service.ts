import residentDTO from "@/app/client-utils/DTO/residentDTO";
import { ResidentForm } from "@/app/client-utils/types/form";
import { prisma } from "@/src/prisma/prisma";
import { uploadPhoto } from "../cloudinary/service";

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
