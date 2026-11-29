import { theme } from "@/config/theme";

/**
 * Converts `theme.ts` into CSS custom properties (`--ev-*`).
 * The root layout injects the result into <head>, and `globals.css`
 * maps the variables to Tailwind utilities.
 */
function toKebab(value: string) {
  return value.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}

function group(prefix: string, values: Record<string, string | number>) {
  return Object.entries(values)
    .map(([key, value]) => `--ev-${prefix}-${toKebab(key)}:${value};`)
    .join("");
}

export function getThemeCss() {
  const variables = [
    group("color", theme.colors),
    group("font", theme.fonts),
    group("weight", theme.fontWeights),
    group("text", theme.fontSizes),
    group("leading", theme.lineHeights),
    group("tracking", theme.letterSpacing),
    group("layout", theme.layout),
    group("radius", theme.radii),
    group("shadow", theme.shadows),
  ].join("");

  return `:root{${variables}}`;
}
