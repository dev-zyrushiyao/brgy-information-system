import Gender from "../constants/gender";
import { RegisterForm } from "../types/type";

export default class RegisterDTO {
  firstName: string;
  middleName?: string | null;
  lastName: string;
  gender: Gender;
  email: string;
  password: string;

  constructor(form: RegisterForm) {
    this.firstName = form.firstName.trim();
    this.middleName = form.middleName?.trim() || null;
    this.lastName = form.lastName.trim();
    this.gender = form.gender;
    this.email = form.email.trim().toLocaleLowerCase();
    this.password = form.password.trim();
  }
}
