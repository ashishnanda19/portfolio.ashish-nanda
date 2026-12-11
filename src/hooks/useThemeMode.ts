/** The site is light-only. Kept as a hook so existing callers keep working. */
export function useThemeMode(): "light" | "dark" {
  return "light";
}
