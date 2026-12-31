"use client";

import {
  Alert,
  Button,
  Divider,
  PasswordInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { type FormErrors, schemaResolver, useForm } from "@mantine/form";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { z } from "zod";
import { authClient } from "@/src/lib/auth-client";

const signInSchema = z.object({
  email: z.email({ error: "Enter a valid email" }),
  password: z.string().min(1, { error: "Enter your password" }),
});

type SignInValues = z.infer<typeof signInSchema>;

export function SignInForm({ oauthError }: { oauthError?: string }) {
  const router = useRouter();
  const [isRefreshing, startRefresh] = useTransition();
  const [isRedirecting, startRedirect] = useTransition();

  const form = useForm<SignInValues>({
    name: "sign-in",
    initialValues: { email: "", password: "" },
    // root is not a field, it holds errors about the whole sign-in
    initialErrors: oauthError ? { root: oauthError } : {},
    validate: schemaResolver(signInSchema, { sync: true }),
    onValuesChange: () => form.clearFieldError("root"),
  });

  const isSigningIn = form.submitting || isRefreshing;

  const handleSubmit = async (values: SignInValues) => {
    const { error } = await authClient.signIn.email(values);
    if (error) {
      form.setErrors({
        root: error.message || "Could not sign in. Try again.",
      });
      return;
    }
    // Keeps the button loading until the server has rendered the signed-in page
    startRefresh(() => router.refresh());
  };

  const handleErrors = (errors: FormErrors) => {
    form.focusInput(Object.keys(errors)[0]);
  };

  const signInWithKeycloak = () =>
    startRedirect(async () => {
      form.clearErrors();
      const { error } = await authClient.signIn.social({
        provider: "keycloak",
        callbackURL: "/",
        errorCallbackURL: "/",
      });
      if (error) {
        form.setErrors({
          root: error.message || "Could not reach Keycloak. Try again.",
        });
      }
    });

  return (
    <Stack gap="md">
      {form.errors.root && (
        <Alert color="red" title="Sign-in failed">
          {form.errors.root}
        </Alert>
      )}
      <form noValidate onSubmit={form.onSubmit(handleSubmit, handleErrors)}>
        <Stack gap="md">
          <TextInput
            type="email"
            label="Email"
            placeholder="you@example.com"
            autoComplete="email"
            withAsterisk
            {...form.getInputProps("email")}
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            autoComplete="current-password"
            withAsterisk
            {...form.getInputProps("password")}
          />
          <Button
            type="submit"
            fullWidth
            loading={isSigningIn}
            disabled={isRedirecting}
          >
            Sign in
          </Button>
        </Stack>
      </form>
      <Divider label="or" />
      <Button
        variant="default"
        fullWidth
        onClick={signInWithKeycloak}
        loading={isRedirecting}
        disabled={isSigningIn}
      >
        Continue with Keycloak
      </Button>
    </Stack>
  );
}
