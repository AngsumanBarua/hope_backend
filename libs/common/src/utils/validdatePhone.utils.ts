import { isValidPhoneNumber } from "libphonenumber-js";

export function validatePhone(phone: string) {
  const cleaned = phone.trim();
  return cleaned.startsWith('+') && isValidPhoneNumber(cleaned);
}
