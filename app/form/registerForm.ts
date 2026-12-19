import Gender from "../client-utils/gender";

export type RegisterForm = {
  firstName: string;
  middleName?: string | null;
  lastName: string;
  gender: Gender;
  email: string;
  password: string;
};
