import { prismaAdapter } from "@prisma/orm-better-auth";
import { betterAuth } from "better-auth/minimal";
import { nextCookies } from "better-auth/next-js";
import { db } from "../prisma/db";

export const auth = betterAuth({
  database: prismaAdapter(db),
  emailAndPassword: {
    enabled: true,
  },
  // nextCookies must stay the last plugin.
  plugins: [nextCookies()],
});
