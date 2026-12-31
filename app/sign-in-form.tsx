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
        console.error("Keycloak sign-in failed", error);
        setError("Keycloak ist nicht erreichbar. Versuchen Sie es erneut.");
      }
    });

  return (
    <Stack gap="md">
      {error && (
        <Alert color="red" title="Anmeldung fehlgeschlagen">
          {error}
        </Alert>
      )}
      <Button fullWidth onClick={signInWithKeycloak} loading={isRedirecting}>
        Mit Keycloak anmelden
      </Button>
    </Stack>
  );
}
