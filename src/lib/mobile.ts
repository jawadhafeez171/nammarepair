/** Returns the 10-digit Indian mobile number, or null. Accepts +91, 0091, 91 or 0 prefixes and spaces/dashes. */
export function normaliseMobile(value: string): string | null {
  const digits = value.replace(/[\s\-()]/g, '').replace(/^(\+91|0091|91(?=\d{10}$)|0)/, '');
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}
