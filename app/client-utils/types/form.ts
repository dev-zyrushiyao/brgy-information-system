import Area from "../constants/area";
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

export type ResidentForm = {
  firstName: string;
  middleName?: string | null;
  lastName: string;
  gender: Gender;
  birthday: Date;
  address: string;
  area: Area;
  contactNumber?: string | null;
  email?: string | null;
  image?: File | null;
};
