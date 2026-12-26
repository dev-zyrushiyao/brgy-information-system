/** @deprecated only use on Prisma ORM Create/JWT + localStorage; skip this if you use Better-Auth. */
export type Status = "success" | "failed";

/** @deprecated only use on Prisma ORM Create/JWT + localStorage; skip this if you use Better-Auth. */
export type RegistrationResponse = {
  message: string;
  status: Status;
};

/** @deprecated only use on Prisma ORM Create/JWT + localStorage; skip this if you use Better-Auth. */
export type LoginResponse = {
  message: string;
  status: Status;
};
/** @deprecated only use on Prisma ORM Create/JWT + localStorage; skip this if you use Better-Auth. */
export type AuthResponse = {
  firstName: string;
  middleName: string;
  lastName: string;
  email: string;
  token: string;
};

//default return type of Better Auth API such as
//POST /api/auth/sign-up/email and POST /api/auth/sign-in/email
export type BetterAuthResponse = {
  message: string;
  code: string;
};

//use for non-Better Auth API
export type FormResponse = {
  message: string;
  status: boolean;
};
