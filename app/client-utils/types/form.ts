
import Gender from "../constants/gender";

export type LoginForm = {
  email: string;
  password: string;
};

export type RegisterForm = {
  firstName: string;
  middleName?: string | null;
  lastName: string;
  gender: Gender;
  email: string;
  password: string;
};


