// Shared checks for the sign-up and forgot-password forms.
// A simple pattern: some characters, an @, more characters, a dot, more characters.
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
