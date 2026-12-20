import Role from "@/server/server-utils/constants/role";
import { betterAuth } from "better-auth";
import { Pool } from "pg";
import bcrypt from "bcrypt";

export const auth = betterAuth({
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
  }),

  emailAndPassword: {
    enabled: true,
    password: {
      hash: (password) => bcrypt.hash(password, 10),
      verify: ({ hash, password }) => bcrypt.compare(password, hash),
    },
  },
  user: {
    additionalFields: {
      role: {
        type: [Role.Staff, Role.Administrator],
        defaultValue: Role.Staff,
        input: false, // prevent self-assignment during sign-up
      },
    },
  },
});
