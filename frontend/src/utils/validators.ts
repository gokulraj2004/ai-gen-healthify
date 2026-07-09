/**
 * Validate that a value is not empty.
 * Returns null if valid, error string if invalid.
 * Can also be used as a boolean check: !validateRequired(value) means valid.
 */
export function validateRequired(value: string, fieldName = 'Field'): string | null {
  if (!value || value.trim().length === 0) {
    return `${fieldName} is required`;
  }
  return null;
}

/**
 * Validate email format.
 * Returns null if valid, error string if invalid.
 * Can also be used as a boolean check: !validateEmail(value) means valid.
 */
export function validateEmail(value: string): string | null {
  const requiredError = validateRequired(value, 'Email');
  if (requiredError) return requiredError;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) {
    return 'Please enter a valid email address';
  }
  return null;
}

/**
 * Validate minimum length.
 * Returns null if valid, error string if invalid.
 * Can also be used as a boolean check: !validateMinLength(value, n) means valid.
 */
export function validateMinLength(value: string, minLength: number, fieldName = 'Field'): string | null {
  if (!value || value.length < minLength) {
    return `${fieldName} must be at least ${minLength} characters`;
  }
  return null;
}

/**
 * Validate maximum length.
 */
export function validateMaxLength(value: string, maxLength: number, fieldName = 'Field'): string | null {
  if (value && value.length > maxLength) {
    return `${fieldName} must be at most ${maxLength} characters`;
  }
  return null;
}

/**
 * Validate password strength.
 */
export function validatePassword(value: string): string | null {
  const minLengthError = validateMinLength(value, 8, 'Password');
  if (minLengthError) return minLengthError;

  if (!/[A-Z]/.test(value)) {
    return 'Password must contain at least one uppercase letter';
  }
  if (!/[a-z]/.test(value)) {
    return 'Password must contain at least one lowercase letter';
  }
  if (!/[0-9]/.test(value)) {
    return 'Password must contain at least one number';
  }
  return null;
}

/**
 * Validate that two values match (e.g., password confirmation).
 */
export function validateMatch(value: string, matchValue: string, fieldName = 'Fields'): string | null {
  if (value !== matchValue) {
    return `${fieldName} do not match`;
  }
  return null;
}