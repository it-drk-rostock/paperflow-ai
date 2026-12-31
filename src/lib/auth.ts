import { prismaAdapter } from "@prisma/orm-better-auth";
import { betterAuth } from "better-auth/minimal";
import { nextCookies } from "better-auth/next-js";
import { genericOAuth, keycloak } from "better-auth/plugins/generic-oauth";
import { z } from "zod";
import { db } from "../prisma/db";

const env = z
  .object({
    KEYCLOAK_ISSUER: z.url(),
    KEYCLOAK_CLIENT_ID: z.string().min(1),
    KEYCLOAK_CLIENT_SECRET: z.string().min(1),
  })
  .parse(process.env);

export const auth = betterAuth({
  database: prismaAdapter(db),
  emailAndPassword: {
    enabled: true,
    // New users can only be created by signing in with Keycloak
    disableSignUp: true,
  },
  plugins: [
    // Callback URL to allow in Keycloak: <BETTER_AUTH_URL>/api/auth/callback/keycloak
    genericOAuth({
      config: [
        keycloak({
          issuer: env.KEYCLOAK_ISSUER,
          clientId: env.KEYCLOAK_CLIENT_ID,
          clientSecret: env.KEYCLOAK_CLIENT_SECRET,
        }),
      ],
    }),
    // nextCookies must stay the last plugin.
    nextCookies(),
  ],
});
