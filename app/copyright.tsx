import { Text } from "@mantine/core";
import { cacheLife } from "next/cache";
import { branding } from "@/src/lib/branding";

export async function Copyright() {
  // Cached so that pages stay static, and refreshed daily so that the year changes
  "use cache";
  cacheLife("days");

  if (!branding.companyName) {
    return null;
  }

  return (
    <Text component="footer" size="xs" ta="center" p="md">
      © {new Date().getFullYear()} {branding.companyName}
    </Text>
  );
}
