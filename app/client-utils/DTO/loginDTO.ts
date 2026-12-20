import { LoginForm } from "../types/type";

export default class LoginDTO {
  email: string;
  password: string;

  constructor(login: LoginForm) {
    this.email = login.email;
    this.password = login.password;
  }
}
