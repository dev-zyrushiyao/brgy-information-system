export type Status = "success" | "failed";

export type RegistrationResponse = {
  message: string;
  status: Status;
};

export type LoginResponse = {
  message: string;
  status: Status;
};

export type AuthUser = {
  readonly email: string;
  readonly firstName: string;
  readonly middleName?: string | null;
  readonly lastName: string;
  readonly token: string;
  readonly role: string;
};
