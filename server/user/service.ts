import { RegisterForm } from "@/app/form/registerForm";
import { db } from "@/src/prisma/db";
import { hashPassword } from "../security/bcrypt";

export async function createUser(user: RegisterForm): Promise<void> {
  const { password, middleName, ...rest } = user;
  const passwordHash = await hashPassword(password);

  await db.orm.public.User.create({
    ...rest,
    middleName: middleName?.trim() || null,
    password: passwordHash,
  });
}
