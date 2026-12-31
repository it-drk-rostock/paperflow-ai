"use client";

import { Alert, Button, Stack } from "@mantine/core";
import { useState, useTransition } from "react";
import { authClient } from "@/src/lib/auth-client";

export function SignInForm({ oauthError }: { oauthError?: string }) {
  const [error, setError] = useState(oauthError);
  const [isRedirecting, startRedirect] = useTransition();

  const signInWithKeycloak = () =>
    startRedirect(async () => {
      setError(undefined);
      const { error } = await authClient.signIn.social({
        provider: "keycloak",
        callbackURL: "/",
        errorCallbackURL: "/",
      });
      if (error) {
        setError(error.message || "Could not reach Keycloak. Try again.");
      }
    });

  return (
    <Stack gap="md">
      {error && (
        <Alert color="red" title="Sign-in failed">
          {error}
        </Alert>
      )}
      <Button fullWidth onClick={signInWithKeycloak} loading={isRedirecting}>
        Continue with Keycloak
      </Button>
    </Stack>
  );
}
