/**
 * Card validation utilities: Luhn check and scheme detection.
 * Supports Visa, Mastercard, American Express, and JCB.
 */

const SCHEMES = {
  VISA: 'visa',
  MASTERCARD: 'mastercard',
  AMEX: 'amex',
  JCB: 'jcb',
};

/**
 * Luhn algorithm for structural card number validation.
 * @param {string} digits - Card number digits only (no spaces)
 * @returns {boolean}
 */
export function luhnCheck(digits) {
  if (!/^\d+$/.test(digits) || digits.length < 13) return false;
  let sum = 0;
  let alternate = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i], 10);
    if (alternate) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alternate = !alternate;
  }
  return sum % 10 === 0;
}

/**
 * Detect card scheme from raw input (may include spaces).
 * Returns null if no scheme matches or number is too short.
 * @param {string} raw - Raw card number input
 * @returns {string|null} - SCHEMES value or null
 */
export function detectScheme(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 4) return null;

  const first = digits[0];
  const firstTwo = digits.slice(0, 2);
  const firstFour = digits.slice(0, 4);

  // Visa: starts with 4, length 13 or 16
  if (first === '4' && (digits.length === 13 || digits.length === 16)) {
    return SCHEMES.VISA;
  }
  if (first === '4') return SCHEMES.VISA; // show scheme while typing

  // Amex: 34 or 37, length 15
  if ((firstTwo === '34' || firstTwo === '37') && digits.length <= 15) {
    return SCHEMES.AMEX;
  }

  // Mastercard: 51-55 or 2221-2720, length 16
  const two = parseInt(firstTwo, 10);
  const four = parseInt(firstFour, 10);
  if (digits.length <= 16) {
    if (two >= 51 && two <= 55) return SCHEMES.MASTERCARD;
    if (four >= 2221 && four <= 2720) return SCHEMES.MASTERCARD;
  }

  // JCB: 3528-3589, length 16
  if (four >= 3528 && four <= 3589 && digits.length <= 16) {
    return SCHEMES.JCB;
  }

  return null;
}

/**
 * Validate card number: non-empty, digits only, Luhn pass, length valid for scheme.
 * @param {string} raw - Raw card number input
 * @returns {{ valid: boolean, scheme: string|null, message?: string }}
 */
export function validateCardNumber(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 0) {
    return { valid: false, scheme: null, message: 'Card number is required' };
  }
  const scheme = detectScheme(raw);
  if (scheme === SCHEMES.AMEX && digits.length !== 15) {
    return { valid: false, scheme, message: 'Amex must be 15 digits' };
  }
  if (scheme === SCHEMES.VISA && digits.length !== 13 && digits.length !== 16) {
    return { valid: false, scheme, message: 'Visa must be 13 or 16 digits' };
  }
  if (scheme === SCHEMES.MASTERCARD && digits.length !== 16) {
    return { valid: false, scheme, message: 'Mastercard must be 16 digits' };
  }
  if (scheme === SCHEMES.JCB && digits.length !== 16) {
    return { valid: false, scheme, message: 'JCB must be 16 digits' };
  }
  if (!scheme && digits.length >= 13) {
    return { valid: false, scheme: null, message: 'Unrecognized card scheme' };
  }
  if (!luhnCheck(digits)) {
    return { valid: false, scheme, message: 'Invalid card number' };
  }
  return { valid: true, scheme };
}

/**
 * Validate expiry date string (MM/YY). Must not be in the past.
 * @param {string} value - e.g. "12/25"
 * @returns {{ valid: boolean, message?: string }}
 */
export function validateExpiry(value) {
  const trimmed = (value || '').trim();
  if (!trimmed) return { valid: false, message: 'Expiry date is required' };
  const match = trimmed.match(/^(\d{1,2})\/(\d{2})$/) || trimmed.match(/^(\d{1,2})\/(\d{4})$/);
  if (!match) return { valid: false, message: 'Use MM/YY' };
  let month = parseInt(match[1], 10);
  let year = parseInt(match[2], 10);
  if (match[2].length === 4) year = year % 100;
  if (month < 1 || month > 12) return { valid: false, message: 'Invalid month' };
  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;
  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return { valid: false, message: 'Card has expired' };
  }
  return { valid: true };
}

/**
 * Validate CVV. 3 digits (4 for Amex).
 * @param {string} value
 * @param {string|null} scheme - SCHEMES value
 * @returns {{ valid: boolean, message?: string }}
 */
export function validateCvv(value, scheme) {
  const digits = (value || '').replace(/\D/g, '');
  if (digits.length === 0) return { valid: false, message: 'CVV is required' };
  const required = scheme === SCHEMES.AMEX ? 4 : 3;
  if (digits.length !== required) {
    return { valid: false, message: scheme === SCHEMES.AMEX ? 'Amex uses 4 digits' : 'Enter 3 digits' };
  }
  return { valid: true };
}

export { SCHEMES };
