
export class Validator {

  // Check if a value is required
  static validateRequired(value, fieldName) {
    if (
      value === undefined ||
      value === null ||
      String(value).trim() === ""
    ) {
      throw new Error(`${fieldName} is required.`);
    }
  }

  // Validate email address
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      throw new Error("Invalid email address.");
    }
  }

  // Validate positive number
  static validatePositiveNumber(value, fieldName) {
    if (!Number.isFinite(value) || value <= 0) {
      throw new Error(`${fieldName} must be a positive number.`);
    }
  }

}
