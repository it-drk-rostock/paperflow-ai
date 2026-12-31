import { Image, Text } from "@mantine/core";
import { branding } from "@/src/lib/branding";

export function AppLogo() {
  const { appName, logo } = branding;

  if (!logo) {
    return (
      <Text size="xl" fw={700} c="var(--mantine-color-bright)">
        {appName}
      </Text>
    );
  }

  return (
    <Image
      src={logo.src}
      alt={appName}
      w={logo.width}
      h={logo.height}
      maw="100%"
      fit="contain"
      radius={0}
    />
  );
}
