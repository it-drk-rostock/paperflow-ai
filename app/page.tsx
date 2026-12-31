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
    ? "An account with this email already exists. Sign in with your password instead."
    : "Keycloak could not sign you in. Try again.";
}

function SignInSkeleton() {
  return (
    <>
      <SignInTitle />
      <Stack gap="md" aria-busy="true">
        {["email", "password"].map((field) => (
          <Stack key={field} gap={6}>
            <Skeleton h={14} w={120} />
            <Skeleton h={36} />
          </Stack>
        ))}
      </Stack>
    </>
  );
}
