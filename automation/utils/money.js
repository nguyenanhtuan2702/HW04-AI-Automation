/**
 * Read a VND amount from UI text such as "Tiết kiệm: -4,500,000 ₫".
 * The SUT formats numbers with toLocaleString(), whose separators depend on the
 * browser locale, so the assertion compares numbers instead of formatted strings.
 */
export function parseVnd(text) {
  const match = String(text).match(/-?\d[\d.,\s]*/);
  if (!match) throw new Error(`No amount found in "${text}"`);
  const negative = match[0].trim().startsWith('-');
  const digits = match[0].replace(/\D/g, '');
  return (negative ? -1 : 1) * Number(digits);
}
