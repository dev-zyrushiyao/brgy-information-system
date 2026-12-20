import Gender from "../constants/gender";
import { RegisterForm } from "../types/type";

export default class RegisterDTO {
  firstName: string;
  middleName?: string | null;
  lastName: string;
  gender: Gender;
  email: string;
  password: string;

  constructor(user: RegisterForm) {
    this.firstName = user.firstName.trim();
    this.middleName = user.middleName ?? null;
    this.lastName = user.lastName.trim();
    this.gender = user.gender;
    this.email = user.email.trim().toLocaleLowerCase();
    this.password = user.password.trim();
  }
}
