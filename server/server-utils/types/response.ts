export type Status = "passed" | "failed";

export type RegistrationResponse = {
  message: string;
  status: Status;
};

export type LoginResponse = {
  message: string;
  status: Status;
};

export type AuthUser = {
  email: string;
  firstName: string;
  lastName: string;
  token: string;
  role: string;
};
