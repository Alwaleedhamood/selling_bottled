import { ar } from "./ar";

export { ar };

export function t(path: string): string {
  const keys = path.split(".");
  let value: unknown = ar;
  for (const key of keys) {
    value = (value as Record<string, unknown>)?.[key];
  }
  return typeof value === "string" ? value : path;
}
