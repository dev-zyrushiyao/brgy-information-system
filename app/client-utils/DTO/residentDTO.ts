import Area from "../constants/area";
import Gender from "../constants/gender";
import { ResidentForm } from "../types/form";

//image is not included in DTO
export default class residentDTO {
  firstName: string;
  middleName?: string | null;
  lastName: string;
  gender: Gender;
  birthday: Date;
  address: string;
  area: Area;
  contactNumber?: string | null;
  email: string | null;

  constructor(residentForm: Omit<ResidentForm, "image">) {
    const parsedBirthday =
      residentForm.birthday instanceof Date
        ? residentForm.birthday
        : new Date(residentForm.birthday);

    if (Number.isNaN(parsedBirthday.getTime())) {
      throw new Error("Invalid birthday");
    }

    this.firstName = residentForm.firstName.trim();
    this.middleName = residentForm.middleName?.trim() || null;
    this.lastName = residentForm.lastName.trim();
    this.gender = residentForm.gender;
    this.birthday = parsedBirthday;
    this.address = residentForm.address.trim();
    this.area = residentForm.area;
    this.contactNumber = residentForm.contactNumber?.trim() || null;
    this.email = residentForm.email?.trim().toLowerCase() || null;
  }
}

// constructor(
//   firstName: string,
//   middleName: string | null | undefined,
//   lastName: string,
//   gender: Gender,
//   birthday: Date | string,
//   address: string,
//   area: Area,
//   contactNumber?: string | null,
//   email?: string | null,
// ) {
//   this.firstName = firstName.trim();
//   this.middleName = middleName?.trim() || null;
//   this.lastName = lastName.trim();
//   this.gender = gender;
//   this.birthday = birthday instanceof Date ? birthday : new Date(birthday);
//   this.address = address.trim();
//   this.area = area;
//   this.contactNumber = contactNumber?.trim() || null;
//   this.email = email?.trim().toLowerCase() || null;
// }
