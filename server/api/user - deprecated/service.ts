import { db } from "@/src/prisma/db";
import { hashPassword, verifyPassword } from "../../security/bcrypt";

import User from "../../server-utils/types/user";
import { LoginForm, RegisterForm } from "@/app/client-utils/types/form";
import RegisterDTO from "@/app/client-utils/DTO/registerDTO";
import Role from "../../server-utils/constants/role";
import { LoginResponse } from "../../server-utils/types/response";
import { prisma } from "@/src/prisma/prisma";

//@Deprecated
//function used for the traditional CRUD , registration
//Please use the built-in sign-up API from BetterAuth (app\client-service\signUp.ts)
export async function createUser(dto: RegisterDTO): Promise<void> {
  //dto already trimmed the data from DTO
  const passwordHash = await hashPassword(dto.password.trim());
  const defaultRole: Role = Role.Staff;

  // prisma 8 syntax
  // await db.orm.public.User.create({
  //   firstName: dto.firstName,
  //   middleName: dto.middleName,
  //   lastName: dto.lastName,
  //   gender: dto.gender,
  //   email: dto.email,
  //   password: passwordHash,
  //   role: defaultRole,
  // });

  // prisma 7 syntax
  // await prisma.user.create({
  //   data: {
  //     firstName: dto.firstName,
  //     middleName: dto.middleName,
  //     lastName: dto.lastName,
  //     gender: dto.gender,
  //     email: dto.email,
  //     password: passwordHash,
  //     role: defaultRole,
  //   },
  // });

  await prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        name: `${dto.firstName} ${dto.lastName}`,
        firstName: dto.firstName,
        middleName: dto.middleName,
        lastName: dto.lastName,
        gender: dto.gender,
        email: dto.email,
        role: defaultRole,
      },
    });

    await tx.account.create({
      data: {
        userId: user.id,
        providerId: "credential",
        accountId: dto.email,
        password: passwordHash,
      },
    });
  });
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const user = await db.orm.public.User.where({ email }).first();

  return user;
}

export async function loginUser(
  login: LoginForm,
  user: User | null,
): Promise<boolean> {
  if (!user) {
    //user is not found in the database
    return false;
  }

  const verified = await verifyPassword(login.password.trim(), user.password);

  if (!verified) {
    //wrong email or password
    return false;
  }

  return true;
}
