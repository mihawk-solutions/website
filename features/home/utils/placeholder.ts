/** True for owner fill-in values that still contain a "[BRACKETED]" segment. */
export function isPlaceholder(value: string): boolean {
  return /\[[^\]]*\]/.test(value);
}
