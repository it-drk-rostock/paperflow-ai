"use client";

// Core styles must come first, extension styles build on them
import "@mantine/core/styles.css";
import "@mantine/charts/styles.css";
import "@mantine/data-grid/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";
// Registers the locale with dayjs in the browser, which is why this is a client component
import "dayjs/locale/de";
import { MantineProvider } from "@mantine/core";
import { DatesProvider } from "@mantine/dates";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MantineProvider
      defaultColorScheme="auto"
      theme={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
    >
      <DatesProvider settings={{ locale: "de" }}>
        <ModalsProvider>{children}</ModalsProvider>
      </DatesProvider>
      <Notifications />
    </MantineProvider>
  );
}
