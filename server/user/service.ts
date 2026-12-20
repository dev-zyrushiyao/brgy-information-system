import { db } from "@/src/prisma/db";
import { hashPassword, verifyPassword } from "../security/bcrypt";

import { User } from "../server-utils/types/user";
import { LoginForm, RegisterForm } from "@/app/client-utils/types/DTO";

export async function createUser(user: RegisterForm): Promise<void> {
  const { password, middleName, ...rest } = user;
  const passwordHash = await hashPassword(password);

  await db.orm.public.User.create({
    ...rest,
    middleName: middleName?.trim() || null,
    password: passwordHash,
  });
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const user = await db.orm.public.User.where({ email }).first();

  return user;
}

export async function loginUser(login: LoginForm): Promise<void> {
  const user = await findUserByEmail(login.email);

  if (!user) {
    console.log("User does not exist");
    return;
  }

  console.log("UserPW Length: ", user.password.length);
  console.log("LoginPW Length: ", login.password.length);
  console.log(login.password);

  const verified = await verifyPassword(login.password.trim(), user.password);

  if (!verified) {
    console.log("Invalid login credentials, please try again.");
    return;
  }

  console.log("Login success");
}
