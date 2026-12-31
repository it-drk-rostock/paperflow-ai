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
        notifications.show({
          color: "red",
          title: "Could not sign out",
          message: error.message || "Try again.",
        });
        return;
      }
      if (!data.redirect) {
        startTransition(() => router.refresh());
      }
    });

  return (
    <Button variant="default" onClick={signOut} loading={isPending}>
      Sign out
    </Button>
  );
}
