import residentDTO from "@/app/client-utils/DTO/residentDTO";
import { ResidentForm } from "@/app/client-utils/types/form";
import { prisma } from "@/src/prisma/prisma";

export async function addResident(
  dto: Omit<ResidentForm, "image">,
  image?: Express.Multer.File | null,
) {
  const name = [dto.firstName, dto.middleName, dto.lastName]
    .filter(Boolean)
    .join(" ");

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
      image: image?.originalname,
    },
  });
}

