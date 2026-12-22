/**
 * Normalizes an Indian mobile phone input by stripping non-digits and
 * removing a leading '91' country code or '0' trunk prefix when present.
 * @param {string} raw
 * @returns {string}
 */
export function normalizeMobileDigits(raw) {
  const digits = String(raw || '').replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2)
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1)
  }
  return digits
}
