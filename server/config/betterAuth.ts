import Role from "@/server/server-utils/constants/role";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { Pool } from "pg";
import bcrypt from "bcrypt";
import { corsUrl } from "./apiDomainPort";
import { randomUUID } from "crypto";
import { prisma } from "@/src/prisma/prisma";

export const auth = betterAuth({
  // database: new Pool({
  //   connectionString: process.env.DATABASE_URL,
  // }),
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  // logger: { level: "debug" },

  trustedOrigins: [corsUrl],
  emailAndPassword: {
    enabled: true,
    password: {
      hash: (password) => bcrypt.hash(password, 10),
      verify: ({ hash, password }) => bcrypt.compare(password, hash),
    },
    autoSignIn: false,
  },

  //User Table (custom fields not included in Better Auth required fields)
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: Role.Staff,
        input: false,
      },
      firstName: {
        type: "string",
        required: true,
      },
      middleName: {
        type: "string",
        required: false,
        // fieldName: "middle_name", // matches @map("middle_name")
      },
      lastName: {
        type: "string",
        required: true,
      },
      gender: {
        type: "string",
        required: true,
      },
    },
  },

  advanced: {
    database: {
      generateId: () => randomUUID(),
    },
  },
});
