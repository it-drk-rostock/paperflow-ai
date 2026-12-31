import { generateColors } from "@mantine/colors-generator";
import { createTheme, Modal } from "@mantine/core";
import { branding } from "./branding";

export const theme = createTheme({
  // Shade 6 is the one Mantine fills buttons with, so they get exactly the configured color
  ...(branding.primaryColor && {
    colors: { brand: generateColors(branding.primaryColor, { baseShade: 6 }) },
    primaryColor: "brand",
  }),
  fontFamily: "var(--font-geist-sans), sans-serif",
  fontFamilyMonospace: "var(--font-geist-mono), monospace",
  defaultRadius: "md",
  components: {
    Modal: Modal.extend({ defaultProps: { radius: "lg" } }),
  },
});
