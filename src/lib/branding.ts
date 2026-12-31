import { z } from "zod";

// An empty variable in .env counts as not set
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(
    (value) => (value === "" ? undefined : value),
    schema.optional(),
  );

const asset = z
  .string()
  .regex(
    /^(https?:\/\/[^\s/]|\/(?!\/))\S*$/,
    "Must be an http(s):// URL or a path starting with / to a file under public/",
  );

const pixels = z
  .string()
  .regex(/^[1-9]\d*$/, "Must be a whole number of pixels greater than 0")
  .transform(Number);

const schema = z
  .object({
    NEXT_PUBLIC_APP_NAME: optional(z.string()),
    NEXT_PUBLIC_COMPANY_NAME: optional(z.string()),
    NEXT_PUBLIC_APP_LOGO: optional(asset),
    NEXT_PUBLIC_APP_LOGO_WIDTH: optional(pixels),
    NEXT_PUBLIC_APP_LOGO_HEIGHT: optional(pixels),
    NEXT_PUBLIC_APP_SHELL_LOGO: optional(asset),
    NEXT_PUBLIC_APP_SHELL_LOGO_WIDTH: optional(pixels),
    NEXT_PUBLIC_APP_SHELL_LOGO_HEIGHT: optional(pixels),
    NEXT_PUBLIC_APP_FAVICON: optional(asset),
    NEXT_PUBLIC_PRIMARY_COLOR: optional(
      z
        .string()
        .regex(
          /^#([\da-f]{3}|[\da-f]{6})$/i,
          'Must be a quoted hex color such as "#228be6"',
        ),
    ),
  })
  .superRefine((env, ctx) => {
    for (const logo of [
      "NEXT_PUBLIC_APP_LOGO",
      "NEXT_PUBLIC_APP_SHELL_LOGO",
    ] as const) {
      for (const size of [`${logo}_WIDTH`, `${logo}_HEIGHT`] as const) {
        if (env[logo] && !env[size]) {
          ctx.addIssue({
            code: "custom",
            path: [size],
            message: `Required when ${logo} is set`,
          });
        }
      }
    }
  });

// Next.js only inlines variables that are written out as process.env.NAME
const result = schema.safeParse({
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_COMPANY_NAME: process.env.NEXT_PUBLIC_COMPANY_NAME,
  NEXT_PUBLIC_APP_LOGO: process.env.NEXT_PUBLIC_APP_LOGO,
  NEXT_PUBLIC_APP_LOGO_WIDTH: process.env.NEXT_PUBLIC_APP_LOGO_WIDTH,
  NEXT_PUBLIC_APP_LOGO_HEIGHT: process.env.NEXT_PUBLIC_APP_LOGO_HEIGHT,
  NEXT_PUBLIC_APP_SHELL_LOGO: process.env.NEXT_PUBLIC_APP_SHELL_LOGO,
  NEXT_PUBLIC_APP_SHELL_LOGO_WIDTH:
    process.env.NEXT_PUBLIC_APP_SHELL_LOGO_WIDTH,
  NEXT_PUBLIC_APP_SHELL_LOGO_HEIGHT:
    process.env.NEXT_PUBLIC_APP_SHELL_LOGO_HEIGHT,
  NEXT_PUBLIC_APP_FAVICON: process.env.NEXT_PUBLIC_APP_FAVICON,
  NEXT_PUBLIC_PRIMARY_COLOR: process.env.NEXT_PUBLIC_PRIMARY_COLOR,
});

if (!result.success) {
  throw new Error(
    `Invalid branding environment variables:\n${z.prettifyError(result.error)}`,
  );
}

const env = result.data;

function toLogo(src?: string, width?: number, height?: number) {
  return src && width && height ? { src, width, height } : undefined;
}

export const branding = {
  appName: env.NEXT_PUBLIC_APP_NAME ?? "PaperFlowAI",
  companyName: env.NEXT_PUBLIC_COMPANY_NAME,
  logo: toLogo(
    env.NEXT_PUBLIC_APP_LOGO,
    env.NEXT_PUBLIC_APP_LOGO_WIDTH,
    env.NEXT_PUBLIC_APP_LOGO_HEIGHT,
  ),
  shellLogo: toLogo(
    env.NEXT_PUBLIC_APP_SHELL_LOGO,
    env.NEXT_PUBLIC_APP_SHELL_LOGO_WIDTH,
    env.NEXT_PUBLIC_APP_SHELL_LOGO_HEIGHT,
  ),
  favicon: env.NEXT_PUBLIC_APP_FAVICON,
  primaryColor: env.NEXT_PUBLIC_PRIMARY_COLOR,
};
