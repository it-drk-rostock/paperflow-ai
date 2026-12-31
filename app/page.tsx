import { Skeleton, Stack, Text, Title } from "@mantine/core";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import { auth } from "@/src/lib/auth";
import { SignInForm } from "./sign-in-form";
import { SignOutButton } from "./sign-out-button";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignInPage({ searchParams }: PageProps<"/">) {
  return (
    <Stack component="main" w="100%" maw={400} m="auto" p="md" gap="lg">
      <Suspense fallback={<SignInSkeleton />}>
        <SignIn searchParams={searchParams} />
      </Suspense>
    </Stack>
  );
}

async function SignIn({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (session) {
    return (
      <>
        <Title order={1} size="h2" c="var(--mantine-color-bright)">
          You are signed in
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
      Sign in
    </Title>
  );
}

// Better Auth redirects back with ?error=<code> when the Keycloak callback fails
function getOAuthErrorMessage(code: string | string[]) {
  return code === "account_not_linked"
    ? "An account with this email already exists and is not linked to Keycloak. Contact your administrator."
    : "Keycloak could not sign you in. Try again.";
}

function SignInSkeleton() {
  return (
    <>
      <SignInTitle />
      <Skeleton h={36} aria-busy="true" />
    </>
  );
}
