import { Skeleton, Stack, Text, Title } from "@mantine/core";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import { auth } from "@/src/lib/auth";
import { branding } from "@/src/lib/branding";
import { AppLogo } from "./app-logo";
import { Copyright } from "./copyright";
import { SignInForm } from "./sign-in-form";
import { SignOutButton } from "./sign-out-button";

export const metadata: Metadata = {
  // The title template of the root layout does not apply to a page next to it
  title: `Anmelden | ${branding.appName}`,
};

export default function SignInPage({ searchParams }: PageProps<"/">) {
  return (
    <>
      <Stack component="main" w="100%" maw={400} m="auto" p="md" gap="lg">
        <AppLogo />
        <Suspense fallback={<SignInSkeleton />}>
          <SignIn searchParams={searchParams} />
        </Suspense>
      </Stack>
      <Copyright />
    </>
  );
}

async function SignIn({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (session) {
    return (
      <>
        <Title order={1} size="h2" c="var(--mantine-color-bright)">
          Sie sind angemeldet
        </Title>
        <Text size="sm">
          {session.user.name} ({session.user.email})
        </Text>
        <SignOutButton />
      </>
    );
  }

  const { error } = await searchParams;

  return (
    <>
      <SignInTitle />
      <SignInForm
        oauthError={error ? getOAuthErrorMessage(error) : undefined}
      />
    </>
  );
}

function SignInTitle() {
  return (
    <Title order={1} size="h2" c="var(--mantine-color-bright)">
      Anmelden
    </Title>
  );
}

// Better Auth redirects back with ?error=<code> when the Keycloak callback fails
function getOAuthErrorMessage(code: string | string[]) {
  return code === "account_not_linked"
    ? "Ein Konto mit dieser E-Mail-Adresse besteht bereits und ist nicht mit Keycloak verknüpft. Wenden Sie sich an Ihre Administration."
    : "Die Anmeldung über Keycloak ist fehlgeschlagen. Versuchen Sie es erneut.";
}

function SignInSkeleton() {
  return (
    <>
      <SignInTitle />
      <Skeleton h={36} aria-busy="true" />
    </>
  );
}
