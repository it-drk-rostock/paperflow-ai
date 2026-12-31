"use client";

import { Button } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { authClient } from "@/src/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const signOut = () =>
    startTransition(async () => {
      // Keycloak users are redirected to end their Keycloak session as well, then back to "/"
      const { data, error } = await authClient.signOut({ callbackURL: "/" });
      if (error) {
        console.error("Sign-out failed", error);
        notifications.show({
          color: "red",
          title: "Abmeldung fehlgeschlagen",
          message: "Versuchen Sie es erneut.",
        });
        return;
      }
      if (!data.redirect) {
        startTransition(() => router.refresh());
      }
    });

  return (
    <Button variant="default" onClick={signOut} loading={isPending}>
      Abmelden
    </Button>
  );
}
